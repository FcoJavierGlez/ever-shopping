import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { ProductCategory } from "src/products/entities/product.entity";
import { SubProduct } from "src/products/entities/subproduct.entity";
import { CreateSubProductDto } from "../subproduct/create-subproduct.dto";


export class CreateProductDto {

    @ApiProperty(
        {
            type: String,
            description: "Product title - The title of product on the product page",
            nullable: false,
            example: "El Señor de los Anillos nº 01/03 La Comunidad del Anillo (edición revisada): 1 (Biblioteca J. R. R. Tolkien)"
        }
    )
    @IsString()
    @MinLength(3)
    title!: string;

    @ApiProperty(
        {
            type: String,
            description: "Product Name - A product’s short name (such as a tag",
            nullable: false,
            example: "El Señor de los Anillos - La Comunidad del Anillo"
        }
    )
    @IsString()
    @MinLength(3)
    name!: string;
    
    @ApiProperty(
        {
            type: String,
            example: "Minotauro"
        }
    )
    @IsString()
    @MinLength(2)
    brand!: string;

    @ApiPropertyOptional(
        {
            type: String,
            isArray: true,
            example: [
                'párrafo 1 de la descripción',
                'párrafo 2 de la descripción',
                'párrafo 3 de la descripción',
            ],
        }
    )
    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    description?: string[];

    @ApiPropertyOptional(
        {
            type: String,
            isArray: true,
            default: []
        }
    )
    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    about?: string[];

    @ApiProperty(
        {
            enum: ProductCategory,
            enumName: 'ProductCategory',
            description: 'Product Category',
            example: ProductCategory.LIBROS
        }
    )
    @IsEnum(ProductCategory)
    category!: ProductCategory;

    @ApiPropertyOptional(
        {
            type: String,
            description: 'Product model type',
            nullable: true,
            example: 'Tipo de cubierta',
        }
    )
    @IsString()
    @IsOptional()
    modelType?: string;

    @ApiPropertyOptional(
        {
            type: String,
            isArray: true,
            default: [],
            example: [
                "El Señor de los Anillos",
                "La Comunidad del Anillo",
                "Tolkien",
                "fantasía"
            ]
        }
    )
    @IsString( { each: true } )
    @IsArray()
    @IsOptional()
    tags?: string [];

    @ApiPropertyOptional({
        type: CreateSubProductDto
    })
    @IsArray()
    @IsOptional()
    subProducts?: SubProduct[];

}
