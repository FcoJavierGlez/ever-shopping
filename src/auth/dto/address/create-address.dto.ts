import { IsBoolean, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from "class-validator";
import { User } from "src/auth/entities/user.entity";


export class CreateAddressDto {
    @IsUUID()
    @IsOptional()
    id?: string;

    @IsOptional()
    user?: User;

    @IsString()
    @MinLength(4)
    @MaxLength(12)
    name!: string;

    @IsBoolean()
    isDefault!: boolean;

    @IsString()
    @MinLength(4)
    country!: string;

    @IsString()
    @MinLength(3)
    province!: string;

    @IsString()
    @MinLength(3)
    city!: string;

    @IsString()
    @MinLength(4)
    postalCode!: string;

    @IsString()
    @MinLength(10)
    address_1!: string;

    @IsString()
    @IsOptional()
    @MinLength(4)
    address_2?: string;

    @IsString()
    @MinLength(9)
    @Matches(/^(\(\+\d{1,3}\) ?|\+\d{1,3} )?\d{3} \d{2} \d{2} \d{2}$/, {
        message: 'El teléfono debe tener el formato (+99) 999 99 99 99 / +99 999 99 99 99 ó 999 99 99 99'
    })
    phone!: string;
}
