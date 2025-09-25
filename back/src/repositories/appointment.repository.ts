import moment from "moment";
import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/appointment.entity";
import { Status } from "../interfaces/appointmentInterface";

export const AppointmentModel = AppDataSource.getRepository(Appointment).extend({
  validateAllowAppointment: function (date: Date, time: string) {
    // Crear objeto moment con fecha y hora
    const appointmentDate = moment(date).set({
      hour: Number(time.split(":")[0]),
      minute: Number(time.split(":")[1]),
      second: 0,
      millisecond: 0,
    });

    const now = moment();

    // 1. No permitir citas en fechas pasadas
    if (!appointmentDate.isAfter(now)) {
      throw new Error("No se pueden crear citas para fechas pasadas");
    }

    // 2. Deben agendarse con más de 24 horas de anticipación
    const diffHours = appointmentDate.diff(now, "hours");
    if (diffHours < 24) {
      throw new Error("Las citas deben agendarse con más de 24 horas de antelación");
    }

    // 3. No fines de semana (0=domingo, 6=sábado)
    const dayOfWeek = appointmentDate.day();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      throw new Error("No se pueden agendar citas los fines de semana");
    }

    // 4. Horario 08:00 a 18:00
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

