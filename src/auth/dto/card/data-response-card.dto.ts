import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsCreditCard, IsString, IsUUID, Matches, MaxLength, MinLength } from "class-validator";
import { User } from "src/auth/entities/user.entity";

export class DataResponseCardDto {

        @ApiProperty(
            {
                type: 'string',
                example: '550e8400-e29b-41d4-a716-446655440000'
            }
        )
        @IsUUID()
        id!: string;
    
        @ApiProperty(
            {
                type: 'string',
                example: 'Fernando'
            }
        )
        @IsString()
        user!: User;
    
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
                type: 'string',
                example: '************149'
            }
        )
        @IsString()
        @IsCreditCard()
        @MinLength(6)
        number!: string;
    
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
