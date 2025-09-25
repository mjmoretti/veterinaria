import { Request, Response } from "express"
import { scheduleAppointmentDTO } from "../DTO/AppointmentDTO"
import { cancelStatusAppService, getAppByIdService, getAppService, registerAppUserService } from "../services/appointmentService"

export const getAppointmentController = async (req:Request , res:Response ): Promise<void>=>{
     try {
        res.status(200).json({
        msg: "Obtener el listado de todos los usuarios",
        data: await getAppService()
    })    
        } catch (error) {
          res.status(404).json({
            msg: error instanceof Error ? error.message: "Error desconocido"
        })  
        }
    
}
export const getAppointmentByIdController = async (req:Request<{id:string}> , res:Response ): Promise<void>=>{
    try {
        res.status(200).json({
        msg: "Obtener el detalle de un turno específico",
        data: await getAppByIdService( (parseInt(req.params.id, 10)))
    })
        } catch (error) {
          res.status(404).json({
            msg: error instanceof Error ? error.message: "Error desconocido"
        })  
        }
    
}

export const registerAppointmentontroller = async (req:Request <unknown, unknown,scheduleAppointmentDTO> , res:Response ) : Promise<void>=>{
     try {
        res.status(201).json({
        msg: "Agendar un nuevo turno",
        data:await registerAppUserService(req.body)
    })
   
        } catch (error) {
          res.status(400).json({
            msg: error instanceof Error ? error.message: "Error desconocido"
        })  
        }
    
}

export const cancelAppointmentontroller = async (req:Request <{id:string}> , res:Response): Promise<void>=>{
    try {
       res.status(200).json({
        msg: "Cambiar el estatus de un turno a “cancelled”.",
        data:await cancelStatusAppService((parseInt(req.params.id, 10)))
    }) 
   
        } catch (error) {
          res.status(404).json({
            msg: error instanceof Error ? error.message: "Error desconocido"
        })  
        }
    
}