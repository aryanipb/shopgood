import bcrypt from "bcryptjs";
import { createUser, findUserByEmail } from "../services/commerceStore.js";
import { HttpError } from "../utils/http.js";
import { signToken } from "../utils/jwt.js";
import { validateAuthPayload } from "../utils/validation.js";

function buildAuthResponse(user) {
  const userId = String(user.id || user._id);

  return {
    token: signToken({
      sub: userId,
      email: user.email,
      role: user.role,
      name: user.name
    }),
    user: {
      id: userId,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
}

export async function register(request, response) {
  const { name, email, password } = validateAuthPayload(request.body, "register");

  if (await findUserByEmail(email)) {
    throw new HttpError(409, "Email already registered");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, passwordHash });

  response.status(201).json(buildAuthResponse(user));
}

export async function login(request, response) {
  const { email, password } = validateAuthPayload(request.body, "login");

  const user = await findUserByEmail(email);

  if (!user) {
    throw new HttpError(401, "Invalid credentials");
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    throw new HttpError(401, "Invalid credentials");
  }

  response.json(buildAuthResponse(user));
}

export function getSession(request, response) {
  response.json({
    user: {
      id: request.user.sub,
      email: request.user.email,
      role: request.user.role,
      name: request.user.name
    }
  });
}
