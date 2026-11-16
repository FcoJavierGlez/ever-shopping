import { IsArray, IsDate, IsEmail, IsEnum, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from "class-validator";
import { Address } from "src/auth/entities/address.entity";
import { Gender, Profile, UserStatus } from "src/auth/entities/user.entity";

export class CreateUserDto {

    @IsUUID()
    @IsOptional()
    id?: string;
    
    @IsString()
    @MinLength(3)
    name!: string;

    @IsString()
    @MinLength(6)
    surname!: string;

    @IsString()
    @IsEmail()
    @MinLength(6)
    email!: string;

    @IsString()
    @MinLength(6)
    @MaxLength(32)
    @Matches(
        /(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'The password must have a Uppercase, lowercase letter and a number'
    })
    password!: string;

    @IsEnum(UserStatus)
    @IsOptional()
    status?: UserStatus;

    @IsEnum(Gender)
    @IsOptional()
    gender?: Gender;

    @IsEnum( Profile, { each: true } )
    @IsOptional()
    @IsArray()
    profile?: Profile[];

    @IsDate()
    @IsOptional()
    birthday?: Date;

    @IsDate()
    @IsOptional()
    lastConnection?: Date | null;

    @IsArray()
    @IsOptional()
    addresses?: Address[];

    // @IsArray()
    // @IsOptional()
    // cards?: Card[];

    //ProductsOpinion       1:N
    //SubProductsFavorites  1:N
    //Carts                 1:1
    //Orders                1:N
}
