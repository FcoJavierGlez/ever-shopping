import { IsBoolean, IsCreditCard, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from "class-validator";
import { User } from "src/auth/entities/user.entity";

export class CreateCardDto {
        @IsUUID()
        @IsOptional()
        id?: string;
    
        @IsOptional()
        user?: User;

        @IsOptional()
        hash?: string;
    
        @IsString()
        @MinLength(4)
        @MaxLength(12)
        name!: string;
    
        @IsBoolean()
        isDefault!: boolean;
    
        @IsString()
        @IsCreditCard()
        @MinLength(6)
        number!: string;
    
        @IsString()
        @MinLength(3)
        cvc!: string;
    
        @IsString()
        @Matches(/^(0[1-9]|1[0-2])\/\d{4}$/, {
            message: 'La fecha debe tener el formato MM/YYYY ó MM/YY'
        })
        expire!: Date;
}
