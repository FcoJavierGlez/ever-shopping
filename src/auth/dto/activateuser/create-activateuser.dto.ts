import { IsBoolean, IsOptional, IsString, IsUUID } from "class-validator";
import { User } from "src/auth/entities/user.entity";

export class CreateActivateUserDto {
    
    @IsOptional()
    user?: User;

    @IsString()
    @IsUUID()
    @IsOptional()
    code?: string;

    @IsBoolean()
    @IsOptional()
    isActivated?: boolean;
}
