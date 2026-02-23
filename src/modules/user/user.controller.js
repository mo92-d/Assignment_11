import { Router } from "express";
import { profile, rotate } from "./user.service.js";
import { successResponse, verifyToken } from "../../common/utils/index.js";
import { authentication, authorization } from "../../middleware/authentication.middleware.js";
import { TokenTypeEnum } from "../../common/enums/security.enum.js";
import { endpoint } from "./user.authorization.js";
import { System_TOKEN_SECRET_KEY } from "../../../config/config.service.js";
const router = Router()

router.get(
    "/",
    authentication(),
    // authorization(endpoint.profile),
    async (req, res, next) => {
        const account = await profile(req.user)
        return successResponse({ res, data: { account } });
    })
router.get("/rotate", authentication(TokenTypeEnum.Refresh), async (req, res, next) => {
    const account = await rotate(req.user, `${req.protocol}://${req.host}`)
    return successResponse({ res, data: { account } });
})
export default router