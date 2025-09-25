import { Request, Response, Router } from "express";
import { cancelAppointmentontroller, getAppointmentByIdController, getAppointmentController, registerAppointmentontroller } from "../controllers/appointmentController";
import { scheduleAppointmentDTO } from "../DTO/AppointmentDTO";

const appointmentRouter:Router = Router()

appointmentRouter.get("/", (req: Request, res: Response)=>getAppointmentController(req,res))

appointmentRouter.get("/:id", (req: Request<{id:string}> , res: Response)=>getAppointmentByIdController(req, res))

appointmentRouter.post("/schedule", (req: Request <unknown, unknown, scheduleAppointmentDTO>, res: Response)=> registerAppointmentontroller(req,res))

appointmentRouter.put("/cancel/:id", (req: Request <{id:string}>, res: Response)=> cancelAppointmentontroller(req,res))

export default appointmentRouter