import moment from "moment";
import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/appointment.entity";
import { Status } from "../interfaces/appointmentInterface";

export const AppointmentModel = AppDataSource.getRepository(Appointment).extend({
  validateAllowAppointment: function (date: Date, time: string) {
   
    const appointmentDate = moment(date).set({
      hour: Number(time.split(":")[0]),
      minute: Number(time.split(":")[1]),
      second: 0,
      millisecond: 0,
    });

    const now = moment();

  
    if (!appointmentDate.isAfter(now)) {
      throw new Error("No se pueden crear citas para fechas pasadas");
    }

    
    const diffHours = appointmentDate.diff(now, "hours");
    if (diffHours < 24) {
      throw new Error("Las citas deben agendarse con más de 24 horas de antelación");
    }

    
    const dayOfWeek = appointmentDate.day();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      throw new Error("No se pueden agendar citas los fines de semana");
    }

   
    const hour = appointmentDate.hour();
    if (hour < 8 || hour > 17) {
      throw new Error("Las citas deben agendarse entre las 08:00 y 18:00");
    }
  },

validateExistingAppointment: async function(userId: number, date: Date, time: string): Promise<void>{
const appFound = await this.findOne({
    where: {
        user: {
            id: userId
        },
        time: time,
        date: date,
        status: Status.active
    }
})
if(appFound) throw new Error (`La cita para el usuario Id: ${userId} con fecha: ${date} y hora ${time} ya existe y se encuentra activa`)
}
})

