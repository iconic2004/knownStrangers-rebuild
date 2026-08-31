import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET;
const ISSUER = "known-strangers";

// Sessions last a week; the cookie is set with a matching maxAge.
const SESSION_TTL = "7d";

if (!SECRET) {
  throw new Error("Missing JWT_SECRET. Set it in .env.local");
}

/**
 * Issue a session token. Keep the payload minimal — it is readable by
 * anyone holding the token, and every field here is duplicated state that
 * can go stale against the database.
 */
export function signSession({ userId, email }) {
  return jwt.sign({ sub: userId, email }, SECRET, {
    expiresIn: SESSION_TTL,
    issuer: ISSUER,
  });
}

/**
 * Verify a session token. Returns null on anything suspect — expired,
 * tampered, wrong issuer — so callers can treat it as "not logged in"
 * without a try/catch at every call site.
 */
export function verifySession(token) {
  if (!token) return null;

  try {
    const payload = jwt.verify(token, SECRET, {
      issuer: ISSUER,
      algorithms: ["HS256"],
    });
    return { userId: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}
