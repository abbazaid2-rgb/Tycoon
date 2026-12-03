import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Prisma, PrismaClient, AccountType, SubscriptionTier } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
const app = express();
const JWT_SECRET = process.env.JWT_SECRET || "";
const FREE_LIMITS = { following: 200, followers: 500, postsPerDay: 3 } as const;

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: (process.env.CORS_ORIGIN || "http://localhost:5173").split(",").map((s) => s.trim()) }));
app.use(express.json({ limit: "32kb" }));
app.use(rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: "draft-7", legacyHeaders: false }));

function publicUser(user: { id: string; email: string; username: string; accountType: AccountType; tier: SubscriptionTier; verified: boolean; followerCount: number; followingCount: number }) {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    accountType: user.accountType.toLowerCase(),
    tier: user.tier.toLowerCase(),
    verified: user.verified,
    hasBadge: user.tier === "PLUS" && user.verified,
    followerCount: user.followerCount,
    followingCount: user.followingCount,
  };
}

function issueToken(userId: string) {
  return jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: "7d" });
}

const asyncRoute = (fn: (req: express.Request, res: express.Response, next: express.NextFunction) => Promise<unknown>) =>
  (req: express.Request, res: express.Response, next: express.NextFunction) => { void fn(req, res, next).catch(next); };

const auth = asyncRoute(async (req, res, next) => {
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "Authentication required" });
  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET) as jwt.JwtPayload;
    if (typeof payload.sub !== "string") return res.status(401).json({ error: "Invalid token" });
    res.locals.userId = payload.sub;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
});

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.post("/auth/register", asyncRoute(async (req, res) => {
  const input = z.object({
    email: z.string().email().max(254),
    username: z.string().trim().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/),
    password: z.string().min(10).max(128),
    accountType: z.enum(["normal", "seller"]).default("normal"),
  }).safeParse(req.body);
  if (!input.success) return res.status(400).json({ error: "Invalid registration details", details: input.error.flatten() });

  const passwordHash = await bcrypt.hash(input.data.password, 12);
  try {
    const user = await prisma.user.create({ data: {
      email: input.data.email.toLowerCase(),
      username: input.data.username.toLowerCase(),
      passwordHash,
      accountType: input.data.accountType === "seller" ? "SELLER" : "NORMAL",
    } });
    return res.status(201).json({ user: publicUser(user), token: issueToken(user.id) });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return res.status(409).json({ error: "Email or username is already registered" });
    }
    throw error;
  }
}));

app.post("/auth/login", asyncRoute(async (req, res) => {
  const input = z.object({ email: z.string().email(), password: z.string().min(1).max(128) }).safeParse(req.body);
  if (!input.success) return res.status(400).json({ error: "Email and password are required" });
  const user = await prisma.user.findUnique({ where: { email: input.data.email.toLowerCase() } });
  if (!user || !(await bcrypt.compare(input.data.password, user.passwordHash))) {
    return res.status(401).json({ error: "Email or password is incorrect" });
  }
  return res.json({ user: publicUser(user), token: issueToken(user.id) });
}));

app.get("/me", auth, asyncRoute(async (_req, res) => {
  const user = await prisma.user.findUnique({ where: { id: res.locals.userId } });
  if (!user) return res.status(404).json({ error: "Account not found" });
  return res.json({ user: publicUser(user), limits: user.tier === "FREE" && user.accountType === "NORMAL" ? FREE_LIMITS : null });
}));

app.get("/plans", (_req, res) => res.json({ currency: "NGN", plans: [
  { id: "free", name: "Free", monthlyPrice: 0, limits: FREE_LIMITS, badge: false },
  { id: "plus", name: "Plus", monthlyPrice: 1200, currency: "NGN", badge: "Verified Member after verification approval", note: "Subscription activation requires a configured payment provider." },
] }));

app.post("/subscriptions/plus/checkout", auth, (_req, res) => res.status(503).json({
  error: "Payments are not configured yet. No subscription was created or charged.",
  required: "Configure a payment provider and validate signed payment webhooks before enabling Plus activation.",
}));

app.get("/verification/status", auth, asyncRoute(async (_req, res) => {
  const user = await prisma.user.findUnique({ where: { id: res.locals.userId }, select: { verified: true, tier: true } });
  if (!user) return res.status(404).json({ error: "Account not found" });
  return res.json({ verified: user.verified, hasBadge: user.verified && user.tier === "PLUS", message: "Verification approval must be performed by a trusted verification process; this scaffold does not collect or store NIN data." });
}));

app.post("/follows/:userId", auth, asyncRoute(async (req, res) => {
  const followerId = res.locals.userId as string;
  const followeeId = req.params.userId;
  if (followerId === followeeId) return res.status(400).json({ error: "You cannot follow yourself" });
  try {
    await prisma.$transaction(async (tx) => {
      const [follower, followee] = await Promise.all([
        tx.user.findUnique({ where: { id: followerId } }),
        tx.user.findUnique({ where: { id: followeeId } }),
      ]);
      if (!follower || !followee) throw Object.assign(new Error("Account not found"), { status: 404 });
      const existing = await tx.follow.findUnique({ where: { followerId_followeeId: { followerId, followeeId } } });
      if (existing) throw Object.assign(new Error("Already following this account"), { status: 409 });
      const followerIsFreeNormal = follower.accountType === "NORMAL" && follower.tier === "FREE";
      const followeeIsFreeNormal = followee.accountType === "NORMAL" && followee.tier === "FREE";
      if (followerIsFreeNormal && follower.followingCount >= FREE_LIMITS.following) throw Object.assign(new Error("Free accounts can follow up to 200 accounts"), { status: 403 });
      if (followeeIsFreeNormal && followee.followerCount >= FREE_LIMITS.followers) throw Object.assign(new Error("This free account has reached its 500-follower limit"), { status: 403 });
      await tx.follow.create({ data: { followerId, followeeId } });
      await Promise.all([
        tx.user.update({ where: { id: followerId }, data: { followingCount: { increment: 1 } } }),
        tx.user.update({ where: { id: followeeId }, data: { followerCount: { increment: 1 } } }),
      ]);
    }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
  } catch (error) {
    const e = error as Error & { status?: number; code?: string };
    if (e.status) return res.status(e.status).json({ error: e.message });
    if (e.code === "P2002") return res.status(409).json({ error: "Already following this account" });
    if (e.code === "P2034") return res.status(409).json({ error: "Concurrent update; please retry" });
    throw error;
  }
  return res.status(201).json({ following: true });
}));

app.delete("/follows/:userId", auth, asyncRoute(async (req, res) => {
  const followerId = res.locals.userId as string;
  const followeeId = req.params.userId;
  const removed = await prisma.$transaction(async (tx) => {
    const follow = await tx.follow.findUnique({ where: { followerId_followeeId: { followerId, followeeId } } });
    if (!follow) return false;
    await tx.follow.delete({ where: { followerId_followeeId: { followerId, followeeId } } });
    await Promise.all([
      tx.user.update({ where: { id: followerId }, data: { followingCount: { decrement: 1 } } }),
      tx.user.update({ where: { id: followeeId }, data: { followerCount: { decrement: 1 } } }),
    ]);
    return true;
  });
  return res.json({ following: false, removed });
}));

app.post("/posts", auth, asyncRoute(async (req, res) => {
  const input = z.object({ body: z.string().trim().min(1).max(5000) }).safeParse(req.body);
  if (!input.success) return res.status(400).json({ error: "Post text must be between 1 and 5000 characters" });
  const userId = res.locals.userId as string;
  try {
    const post = await prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user) throw Object.assign(new Error("Account not found"), { status: 404 });
      const isFreeNormal = user.accountType === "NORMAL" && user.tier === "FREE";
      if (isFreeNormal) {
        const startOfUtcDay = new Date();
        startOfUtcDay.setUTCHours(0, 0, 0, 0);
        const postsToday = await tx.post.count({ where: { authorId: userId, createdAt: { gte: startOfUtcDay } } });
        if (postsToday >= FREE_LIMITS.postsPerDay) throw Object.assign(new Error("Free accounts can publish up to 3 posts per UTC day"), { status: 403 });
      }
      return tx.post.create({ data: { authorId: userId, body: input.data.body, exploreReachMultiplier: 1 } });
    }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
    return res.status(201).json({ post });
  } catch (error) {
    const e = error as Error & { status?: number; code?: string };
    if (e.status) return res.status(e.status).json({ error: e.message });
    if (e.code === "P2034") return res.status(409).json({ error: "Concurrent update; please retry" });
    throw error;
  }
}));

app.get("/posts/explore", asyncRoute(async (req, res) => {
  const limitInput = Number(req.query.limit || 20);
  const take = Number.isFinite(limitInput) ? Math.min(Math.max(Math.floor(limitInput), 1), 50) : 20;
  const posts = await prisma.post.findMany({
    take,
    ...(typeof req.query.cursor === "string" ? { skip: 1, cursor: { id: req.query.cursor } } : {}),
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    include: { author: { select: { id: true, username: true, tier: true, verified: true, accountType: true } } },
  });
  return res.json({ posts: posts.map((post) => ({ ...post, author: { ...post.author, hasBadge: post.author.tier === "PLUS" && post.author.verified } })), nextCursor: posts.length === take ? posts[posts.length - 1].id : null });
}));

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
});

export default app;
