import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Credential } from "./Credential.entity";
import { Appointment } from "./appointment.entity";

@Entity("users")
export class User{
@PrimaryGeneratedColumn()    
id: number
@Column({type:"varchar", length:50,nullable:false} )
name: string
@Column({type:"varchar", length:100,nullable:false, unique:true})
email: string
@Column({type: "date", nullable:false})
birthdate: Date
@Column({type:"integer", nullable:false, unique:true})
nDni: number
@OneToOne(()=> Credential, {cascade:true})
@JoinColumn()
credential: Credential
@OneToMany(()=> Appointment, appointment=> appointment.user)
appointments: Appointment[]
@CreateDateColumn()
createAt?: Date
@UpdateDateColumn()
updateAt?:Date

}



