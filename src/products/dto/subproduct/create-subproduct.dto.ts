import { IsArray, IsDecimal, IsInt, IsNumber, IsOptional, IsString, Min, MinLength } from "class-validator";
import { Product } from "src/products/entities/product.entity";


export class CreateSubProductDto {

    
    @IsOptional()
    product?: Product;
    
    @IsString()
    @MinLength(3)
    model!: string;

    @IsString()
    @MinLength(3)
    color!: string;

    // @IsString( { each: true } )
    // @IsArray()
    // @IsOptional()
    // details?: string[];

    @IsInt()
    @Min(0)
    stock!: number;

    @IsNumber({
        maxDecimalPlaces: 2
    })
    @Min(0)
    price!: number;

    @IsInt()
    @IsOptional()
    @Min(0)
    discount?: number;

    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    images?: string[];
}
