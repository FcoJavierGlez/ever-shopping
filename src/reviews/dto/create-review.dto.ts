import { IsArray, IsInt, IsOptional, IsString, IsUUID, Max, Min, MinLength } from "class-validator";

export class CreateReviewDto {
    // @IsString()
    // @IsUUID()
    // productID!: string;
    
    @IsInt()
    @Min(1)
    @Max(5)
    value!: number;

    @IsString()
    @MinLength(10)
    comment!: string;

    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    images?: string[];
}
