import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsDecimal, IsInt, IsNumber, IsOptional, IsString, Max, Min, MinLength } from "class-validator";
import { Product } from "src/products/entities/product.entity";


export class CreateSubProductDto {

    
    @IsOptional()
    product?: Product;
    
    @ApiPropertyOptional({
        type: String,
        nullable: true,
        default: null,
        example: "Tapa dura"
    })
    @IsOptional()
    @IsString()
    @MinLength(3)
    model?: string | null;

    @ApiPropertyOptional({
        type: String,
        nullable: true,
        default: null,
        example: null
    })
    @IsOptional()
    @IsString()
    @MinLength(3)
    color?: string | null;

    @ApiProperty({
        type: Number,
        example: 350
    })
    @IsInt()
    @Min(0)
    stock!: number;

    @ApiProperty({
        type: Number,
        example: 10
    })
    @IsNumber({
        maxDecimalPlaces: 2
    })
    @Min(0)
    price!: number;

    @ApiPropertyOptional({
        type: Number,
        minimum: 0,
        maximum: 100,
        example: 5,
        default: 0
    })
    @IsInt()
    @IsOptional()
    @Min(0)
    @Max(100)
    discount?: number;

    @ApiPropertyOptional({
        type: String,
        isArray: true,
        example: [
            "6546514845649685456.jpg",
            "6549849814654165465.jpg",
            "8776510987146051651.jpg",
            "6546501490865416574.jpg"
        ],
        default: []
    })
    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    images?: string[];
}
