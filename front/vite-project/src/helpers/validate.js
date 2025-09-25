export const loginFormValidates =(input)=>{
const errors ={}

if(!input.username.trim()){
    errors.username = "Usuario requerido"
}else if(!/^[a-zA-Z0-9]+$/.test(input.username)){
    errors.username = "El usuario debe contener solo letras y números"
}

if(!input.password.trim()){
    errors.password = "Contraseña requerida"
}else if (input.password.length < 8){
    errors.password = "La contraseña debe contener al menos 8 caracteres"
}else if (!/[A-Z]/.test(input.password)){
    errors.password = "La contraseña debe contener al menos una letra mayúscula"
}else if (!/[0-9]/.test(input.password)){
    errors.password = "La contraseña debe contener al menos un número"
}else if (!/[^A-Za-z0-9]/.test(input.password)){
    errors.password = "La contraseña debe contener al menos un caracter especial"
}
return errors
}

export const registerFormValidates = (input)=>{
const errors ={}

if(!input.name.trim()){
    errors.name = "El nombre es requerido"
}else if(!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(input.name)){
    errors.name = "Debe ser un nombre válido"
}

if(!input.email.trim()){
    errors.email = "El correo es requerido"
}else if(!/^\S+@\S+\.\S+$/.test(input.email)){
    errors.email = "El correo debe ser una dirección válida"
}

if(!input.birthdate){
    errors.birthdate = "La fecha de nacimiento es requerida"
}else {
    const today = new Date
    const birthdate = new Date(input.birthdate)
    const age = today.getFullYear() - birthdate.getFullYear()
    const monthDiff = today.getMonth() - birthdate.getMonth()
    const dayDiff = today.getDate() - birthdate.getDate()

    if(
        age < 18 || 
        (age===18 && (monthDiff <0 || (monthDiff===0 && dayDiff <0)))
    ){
        errors.birthdate = "El usuario debe ser mayor a 18 años"
    }
}

if(!input.nDni){
    errors.nDni = "El número de DNI es requerido"
}else if(!/^\d+$/.test(input.nDni)){
    errors.nDni = "El DNI debe contener sólo números"
}else if(input.nDni.length < 7 || input.nDni.length > 8){
    errors.nDni = "El número de DNI debe tener entre 7 y 8 caracteres"
}

if(!input.username.trim()){
    errors.username = "Usuario requerido"
}else if(!/^[a-zA-Z0-9]+$/.test(input.username)){
    errors.username = "El usuario debe contener solo letras y números"
}

if(!input.password.trim()){
    errors.password = "Contraseña requerida"
}else if (input.password.length < 8){
    errors.password = "La contraseña debe contener al menos 8 caracteres"
}else if (!/[A-Z]/.test(input.password)){
    errors.password = "La contraseña debe contener al menos una letra mayúscula"
}else if (!/[0-9]/.test(input.password)){
    errors.password = "La contraseña debe contener al menos un número"
}else if (!/[^A-Za-z0-9]/.test(input.password)){
    errors.password = "La contraseña debe contener al menos un caracter especial"
}
return errors
}
const isTimeValid = (time)=>{
    const [hour, minute] = time.split(":").map(Number)
    const totalMinutes = hour * 60 + minute
    const startTime = 8 * 60
    const endTime = 18 * 60

    return totalMinutes >= startTime && totalMinutes< endTime
}

export const dateTimeValidates = (inputs) =>{
    const errors = {}
    const{date, time} = inputs
    const selectedDateTime = new Date (`${date}T${time}`)
    const now = new Date()
    const twentyFourHoursLater = new Date(now.getTime() +24*60*60*1000)

    if(!date){
        errors.date = "La fecha es obligatoria"
    }else if (selectedDateTime < now){
        errors.date = "No puedes seleccionar una fecha pasada"
    }else if (selectedDateTime < twentyFourHoursLater){
        errors.date ="Debes seleccionar una fecha con al menos 24 horas de anticipación"
    }else if (selectedDateTime.getDay()=== 0 ||selectedDateTime.getDay()===6){
        errors.date ="No se pueden agendar turnos los fines de semana"
    }

    if(!time){
        errors.time = "La hora es obligatoria"
 } else if (!isTimeValid(time)){
    errors.time = "La hora debe estar entre las 8 AM y las 6 PM"
 }
 return errors
}
