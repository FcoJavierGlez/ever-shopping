import { IsInt, IsOptional, IsUUID, Min } from "class-validator";

export class CreateItemsCartDto {
    @IsOptional()
    @IsUUID()
    id?: string;

    @IsInt()
    @Min(1)
    quantity!: number;
}
