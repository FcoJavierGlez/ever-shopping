import { IsArray, IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { SubProduct } from "src/subproducts/entities/subproduct.entity";
import { ProductCategory } from "../entities/product.entity";


export class CreateProductDto {

    @IsString()
    @MinLength(3)
    title!: string;

    @IsString()
    @MinLength(3)
    name!: string;
    
    @IsString()
    @MinLength(2)
    brand!: string;

    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    description?: string[];

    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    about?: string[];

    @IsEnum(ProductCategory)
    category!: ProductCategory;

    @IsString()
    @IsOptional()
    modelType?: string;

    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    tags?: string [];

    @IsArray()
    @IsOptional()
    subProducts?: SubProduct[];

}
