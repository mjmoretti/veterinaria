export interface userRegisterDTO {
  name: string;
  email: string;
  birthdate: Date;
  nDni: number;
  credentialsId: number;
  username: string;
  password: string;
}

export interface userLogingDTO {
  username: string;
  password: string;
}

export interface userInfoDTO {
  name: string;
  email: string;
  username?: string;
}
