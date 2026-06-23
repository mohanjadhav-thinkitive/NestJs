import { IsEmail, IsEnum, IsNotEmpty, IsString ,isNotEmpty } from "class-validator";

// export enum UserRole {
//   Admin = 'Admin',
//   Intern = 'Intern',
//   Engineer = 'Engineer',
// }

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

 @IsString()
 @IsNotEmpty()
  role!: string;
}
