import { TokenTypeEnum } from "../common/enums/index.js";
import { BadRequestException, decodeToken, ForbiddenException } from "../common/utils/index.js"



export const authentication = (tokenType = TokenTypeEnum.Access) => {
    return async (req, res, next) => {
        if (!req?.headers?.authorization) {
            throw BadRequestException({ message: 'Missing authorization key' })
        }
        console.log(req.headers);
        const { authorization } = req.headers
        console.log({ authorization });
        const [flag, credential] = authorization.split(" ");
        if (!flag || !credential) {
            throw BadRequestException({ message: 'Missing authorization parts' })

        }
        console.log({ flag, credential });
        switch (flag) {
            case "Basic":
                const data = Buffer.from(credential, 'base64').toString();
                console.log({ data });
                const [username, password] = data.split(":");
                console.log({ username, password });
                break;
            case "Bearer":
                req.user = await decodeToken({ token: credential, tokenType })
                break;
            default:
                break;
        }

        next()
    }
}

export const authorization = (accessRoles = [], tokenType = TokenTypeEnum.Access) => {
    return async (req, res, next) => {
        if (!req?.headers?.authorization) {
            throw BadRequestException({ message: 'Missing authorization key' })
        }
        req.user = await decodeToken({ token: req.headers.authorization, tokenType })
        if (!accessRoles.includes(req.user.role)) {
            throw ForbiddenException({ message: 'Not allowed account' })
        }
        next()
    }
}