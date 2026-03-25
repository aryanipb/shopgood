import { getUserById, saveUserAddress } from "../services/commerceStore.js";
import { HttpError } from "../utils/http.js";
import { validateAddressPayload } from "../utils/validation.js";

export async function getProfile(request, response) {
  const user = await getUserById(request.user.sub);

  if (!user) {
    throw new HttpError(404, "User not found");
  }

  response.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      addresses: user.addresses || []
    }
  });
}

export async function saveAddress(request, response) {
  const user = await saveUserAddress(request.user.sub, validateAddressPayload(request.body));

  if (!user) {
    throw new HttpError(404, "User not found");
  }

  response.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      addresses: user.addresses || []
    }
  });
}
