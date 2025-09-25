import { scheduleAppointmentDTO } from "../DTO/AppointmentDTO";
import { Appointment } from "../entities/appointment.entity";
import { Status } from "../interfaces/appointmentInterface";
import { AppointmentModel } from "../repositories/appointment.repository";
import { getUserByIdService } from "./userService";




 export const registerAppUserService = async (app: scheduleAppointmentDTO): Promise<Appointment | undefined> =>{
  await getUserByIdService(app.userId)
  AppointmentModel.validateAllowAppointment(app.date, app.time)
  await AppointmentModel.validateExistingAppointment(app.userId, app.date, app.time)
        const newApp : Appointment= AppointmentModel.create({
        date: app.date,
        time: app.time,
        user : {id: app.userId}
        }) 
       
        return await AppointmentModel.save(newApp)
    
 }

 export const getAppByIdService = async (id: number): Promise<Appointment>=>{
const appFound :Appointment | null= await AppointmentModel.findOne({
    where:{
        id: id
    }
})
if(!appFound) throw new Error(`El turno con id: ${id} no fue encontrado`)
    return appFound
 }

export const cancelStatusAppService = async (id: number)=>{
const appFound :Appointment | null= await AppointmentModel.findOne({
    where:{
        id: id
    }
})
if(!appFound) throw new Error(`El turno con id: ${id} no fue encontrado`)
    appFound.status= Status.cancelled
    await AppointmentModel.save(appFound)
}
 export const getAppService = async (): Promise<Appointment[]>=>{
const appointmentFound = await AppointmentModel.find()
if(appointmentFound.length > 0) return appointmentFound
throw new Error(" No hay citas agendadas en el sistema")
 }
