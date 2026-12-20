import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from "class-validator";
import { User } from "src/auth/entities/user.entity";


export class CreateAddressDto {
    
    @IsOptional()
    user?: User;

    @ApiProperty(
        {
            example: "Casa"
        }
    )
    @IsString()
    @MinLength(4)
    @MaxLength(12)
    name!: string;

    @ApiProperty(
        {
            example: true
        }
    )
    @IsBoolean()
    isDefault!: boolean;

    @ApiProperty(
        {
            example: "España"
        }
    )
    @IsString()
    @MinLength(4)
    country!: string;

    @ApiProperty(
        {
            example: "Córdoba"
        }
    )
    @IsString()
    @MinLength(3)
    province!: string;

    @ApiProperty(
        {
            example: "Córdoba"
        }
    )
    @IsString()
    @MinLength(3)
    city!: string;

    @ApiProperty(
        {
            example: "14014"
        }
    )
    @IsString()
    @MinLength(4)
    postalCode!: string;

    @ApiProperty(
        {
            example: "Calle inventada nº 4, 2C"
        }
    )
    @IsString()
    @MinLength(10)
    address_1!: string;

    @ApiPropertyOptional(
        {
            example: ""
        }
    )
    @IsString()
    @IsOptional()
    @MinLength(4)
    address_2?: string;

    @ApiProperty(
        {
            example: "999 99 99 99"
        }
    )
    @IsString()
    @MinLength(9)
    @Matches(/^(\(\+\d{1,3}\) ?|\+\d{1,3} )?\d{3} \d{2} \d{2} \d{2}$/, {
        message: 'El teléfono debe tener el formato (+99) 999 99 99 99 / +99 999 99 99 99 ó 999 99 99 99'
    })
    phone!: string;
}
