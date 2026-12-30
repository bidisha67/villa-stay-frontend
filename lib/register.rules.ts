import { Transform } from "class-transformer";
import { IsEmail, IsNotEmpty, Matches, MaxLength, MinLength } from "class-validator";
import { SameAs } from "./same-as";

export class RegisterRules {
  @Transform(({ value }) => value.trim())
  @IsNotEmpty({ message: "Full name is required" })
  name!: string;

  @Transform(({ value }) => value.trim().toLowerCase())
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @Transform(({ value }) => value.trim().toLowerCase())
  @Matches(/^[a-z0-9_]{3,20}$/, {
    message: "Use 3-20 letters, numbers or underscores",
  })
  @IsNotEmpty({ message: "Username is required" })
  username!: string;

  @Transform(({ value }) => value.trim())
  @Matches(/^\d{10}$/, { message: "Phone number must be 10 digits" })
  @IsNotEmpty({ message: "Phone number is required" })
  phoneNumber!: string;

  @MaxLength(64, { message: "Password can't be longer than 64 characters" })
  @MinLength(8, { message: "Password must be at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;

  @SameAs("password", "Passwords do not match")
  @IsNotEmpty({ message: "Type your password again" })
  confirmPassword!: string;
}