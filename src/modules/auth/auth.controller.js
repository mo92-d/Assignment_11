import { Router } from 'express'
import { login, loginWithGmail, signup, signupWithGmail, verifyOtp } from './auth.service.js';
import { successResponse } from '../../common/utils/index.js';
const router = Router();

router.post("/signup", async (req, res, next) => {
    const result = await signup(req.body)
    const message = "Registration successful. Please verify your email using OTP"
    return successResponse({ res, message: message, status: 201, data: result })
})

router.post("/login", async (req, res, next) => {    
    const result = await login(req.body,`${req.protocol}://${req.host}`)
    return successResponse({ res, data: result })
})
router.post('/verify', async (req,res,next)=>{    
    const user = await verifyOtp(req.body)
    return successResponse({res,message:"verified successfully",data:user})
})


router.post("/signup/gmail", async (req, res, next) => {    
    console.log(req.body);
    const {account,status=201} = await signupWithGmail(req.body,`${req.protocol}://${req.host}`)
    return successResponse({ res,status, data:{account} })
})
router.post("/login/gmail", async (req, res, next) => {    
    const account = await loginWithGmail(req.body,`${req.protocol}://${req.host}`)
    return successResponse({ res, data:{account} })
})

export default router