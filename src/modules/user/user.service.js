import { createLoginCredentials, decodeToken } from "../../common/utils/index.js";

export const profile = async (user) => {
    return user
}

export const rotate = async (user,issuer) => {
  return await createLoginCredentials(user,issuer)
}