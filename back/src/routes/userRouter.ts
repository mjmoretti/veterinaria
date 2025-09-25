import { Request, Response, Router } from "express";
import { getUserByIdController, getUserController, loginUserController, registerUserController } from "../controllers/userController";
import { userLogingDTO, userRegisterDTO } from "../DTO/userDTO";

const userRouter:Router = Router()

userRouter.get("/", (req: Request, res: Response)=>getUserController(req,res))

userRouter.get("/:id", (req: Request<{id:string}> , res: Response): Promise<void>=>getUserByIdController(req, res))

userRouter.post("/register", (req: Request <unknown, unknown, userRegisterDTO>, res: Response)=>registerUserController(req,res))

userRouter.post("/login", (req: Request <unknown, unknown, userLogingDTO>, res: Response)=>loginUserController(req,res))



export default userRouter