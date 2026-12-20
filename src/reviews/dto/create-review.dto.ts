import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsInt, IsOptional, IsString, Max, Min, MinLength } from "class-validator";

export class CreateReviewDto {
    @ApiProperty(
        {
            type: Number,
            description: "Número entero de rango 1-5",
            minimum: 1,
            maximum: 5,
            example: 4
        }
    )
    @IsInt()
    @Min(1)
    @Max(5)
    value!: number;

    @ApiProperty(
        {
            type: String,
            description: "Comentario del producto",
            example: "Producto de gran calidad, mucho mejor de lo esperado!! Volvería comprarlo"
        }
    )
    @IsString()
    @MinLength(10)
    comment!: string;

    @ApiPropertyOptional(
        {
            type: String,
            isArray: true,
            description: "Array de imágenes del producto recibido"
        }
    )
    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    images?: string[];
}
