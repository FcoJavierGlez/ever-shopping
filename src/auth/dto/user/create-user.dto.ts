import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsDate, IsEmail, IsEnum, IsOptional, IsString, Matches, MaxLength, MinLength } from "class-validator";
import { Address } from "src/auth/entities/address.entity";
import { Gender, Profile, UserStatus } from "src/auth/entities/user.entity";

export class CreateUserDto {    
    @ApiProperty(
        {
            example: "Fernando"
        }
    )
    @IsString()
    @MinLength(3)
    name!: string;

    @ApiProperty(
        {
            example: "De la Cruz"
        }
    )
    @IsString()
    @MinLength(6)
    surname!: string;

    @ApiProperty(
        {
            uniqueItems: true,
            example: "fernando.delacruz@gmail.com"
        }
    )
    @IsString()
    @IsEmail()
    @MinLength(6)
    email!: string;

    @ApiProperty(
        {
            minimum: 6,
            maximum: 32,
            description: "The password must have a Uppercase, lowercase letter and a number. MinLength 6 and MaxLength 32",
            example: "g2h4TpqS2X0z"
        }
    )
    @IsString()
    @MinLength(6)
    @MaxLength(32)
    @Matches(
        /(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
        message: 'The password must have a Uppercase, lowercase letter and a number'
    })
    password!: string;

    @ApiProperty(
        {
            type: String,
            enum: Object.values(UserStatus),
            default: UserStatus.PENDING
        }
    )
    @IsEnum(UserStatus)
    @IsOptional()
    status?: UserStatus;

    @ApiProperty(
        {
            enum: Object.values(Gender),
            nullable: true,
            default: null
        }
    )
    @IsEnum(Gender)
    @IsOptional()
    gender?: Gender | null;

    @ApiProperty(
        {
            enum: Profile,
            isArray: true,
            default: Profile.USER,
            example: [Profile.USER, Profile.MANAGEMENT]
        }
    )
    @IsEnum( Profile, { each: true } )
    @IsOptional()
    @IsArray()
    profile?: Profile[];

    @ApiPropertyOptional(
        {
            type: Date,
            nullable: true,
            default: null,
            example: new Date()
        }
    )
    @IsDate()
    @IsOptional()
    birthday?: Date | null;

    @ApiPropertyOptional(
        {
            type: Date,
            nullable: true,
            default: null,
            example: new Date()
        }
    )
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
