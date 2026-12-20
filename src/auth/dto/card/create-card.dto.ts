import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsCreditCard, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from "class-validator";
import { User } from "src/auth/entities/user.entity";

export class CreateCardDto {
        
        @IsOptional()
        user?: User;

        @IsOptional()
        hash?: string;
    
        @ApiProperty(
            {
                type: 'string',
                example: 'Prepago'
            }
        )
        @IsString()
        @MinLength(4)
        @MaxLength(12)
        name!: string;
    
        @ApiProperty(
            {
                type: 'boolean',
                example: true
            }
        )
        @IsBoolean()
        isDefault!: boolean;
    
        @ApiProperty(
            {
                type: 'string',
                example: '556143115249149'
            }
        )
        @IsString()
        @IsCreditCard()
        @MinLength(6)
        number!: string;
    
        @ApiProperty(
            {
                type: 'string',
                example: '668'
            }
        )
        @IsString()
        @MinLength(3)
        cvc!: string;
    
        @ApiProperty(
            {
                type: 'string',
                example: '04/29'
            }
        )
        @IsString()
        @Matches(/^(0[1-9]|1[0-2])\/\d{4}$/, {
            message: 'La fecha debe tener el formato MM/YYYY ó MM/YY'
        })
        expire!: Date;
}
