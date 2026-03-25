import { verifyToken } from "../utils/jwt.js";

export function requireAuth(request, response, next) {
  const header = request.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    response.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    request.user = verifyToken(token);
    next();
  } catch {
    response.status(401).json({ message: "Invalid or expired token" });
  }
}
