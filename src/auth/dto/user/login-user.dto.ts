import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class LoginUserDto {
    @ApiProperty({
        example: "fernando.delacruz@gmail.com"
    })
    @IsString()
    @IsEmail()
    @MinLength(6)
    email!: string;

    @ApiProperty({
        example: "g2h4TpqS2X0z"
    })
    @IsString()
    @MinLength(6)
    @MaxLength(32)
    @Matches(
        /(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'The password must have a Uppercase, lowercase letter and a number'
    })
    password!: string;
}
