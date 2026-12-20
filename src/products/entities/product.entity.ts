import { ApiProperty } from "@nestjs/swagger";
import { SubProduct } from "src/products/entities/subproduct.entity";
import { Review } from "src/reviews/entities/review.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

export enum ProductCategory {
    LIBROS = "Libros",
    CINE = "Cine",
    ELECTRONICA = "Electrónica",
    INFORMATICA = "Informática",
    VIDEOJUEGOS = "Videojuegos",
    HOGAR = "Hogar",
    MODA = "Moda",
    PAPELERIA = "Papelería",
    BRICOLAJE_Y_HERRAMIENTAS = "Bricolaje y herramientas"
}

const setTags = (tags: string[]): string [] => {
    const newTags = new Set(tags);
    return [...newTags];
}

const normalize = (name: string): string => {
    return name.toLowerCase().trim().replaceAll("_", " ");
}

@Entity()
export class Product {

    @ApiProperty({
        example: '70907a00-4ff2-40ff-b25d-18bfca2436f0',
        description: 'Product ID',
        uniqueItems: true
    })
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    //El título del producto en la página
    @ApiProperty({
        example: 'El Señor de los Anillos nº 01/03 La Comunidad del Anillo (edición revisada): 1 (Biblioteca J. R. R. Tolkien)',
        description: 'Product title - The title of product on the product page'
    })
    @Column('text')
    title!: string;

    //El nombre del producto simplificado (añadir como tag)
    @ApiProperty({
        example: 'El Señor de los Anillos - La Comunidad del Anillo',
        description: 'Product Name - A product’s short name (such as a tag)',
        uniqueItems: true
    })
    @Column('text', {
        unique: true
    })
    name!: string;

    @ApiProperty({
        example: 'Minotauro',
        description: 'Product Brand',
    })
    @Column('text')
    brand!: string;

    //Descripción agrega párrafos
    @ApiProperty({
        type: String,
        isArray: true,
        example: [
            'párrafo 1 de la descripción',
            'párrafo 2 de la descripción',
            'párrafo 3 de la descripción',
        ],
        description: 'Product Description',
    })
    @Column('text', {
        array: true,
        default: []
    })
    description?: string[];

    //About detalla el producto en formato lista
    @ApiProperty({
        type: String,
        isArray: true,
        example: [
            'punto 1 de la lista descriptiva',
            'punto 2 de la lista descriptiva',
            'punto 3 de la lista descriptiva',
        ],
        description: 'Product Description List',
    })
    @Column('text', {
        array: true,
        default: []
    })
    about?: string[];

    @ApiProperty({
        example: ProductCategory.LIBROS,
        enum: ProductCategory,
        enumName: 'ProductCategory',
        description: 'Product Category',
    })
    @Column({
        type: 'enum',
        enum: ProductCategory,
        default: ProductCategory.LIBROS
    })
    category!: ProductCategory;

    @ApiProperty({
        example: 'Tipo de cubierta',
        type: String,
        nullable: true,
        description: 'Product Model Type',
    })
    @Column({
        type: 'text',
        default: null,
        nullable: true
    })
    modelType?: string | null;

    @Column('text', {
        array: true,
        default: []
    })
    tags?: string[];

    @Column('timestamp')
    createdBy?: Date;

    @Column('timestamp')
    updatedBy?: Date;

    @OneToMany(
        () => SubProduct,
        subProduct => subProduct.product, 
        { cascade: ['insert', 'update'] } //true
    )
    subProducts?: SubProduct[];

    @OneToMany(
        () => Review,
        review => review.product, 
        { cascade: ['insert', 'update'] } //true
    )
    reviews?: Review[];

    @BeforeInsert()
    @BeforeUpdate()
    normalizeName() {
        this.name = normalize(this.name);
    }

    @BeforeInsert()
    @BeforeUpdate()
    setNormalizeTags() {
        const normalizeTags = setTags(
            [ 
                ...(this.tags?.map( t => t.toLowerCase() ) ?? []),
                normalize(this.brand)
            ]
            .filter( e => e != "" )
        );
        this.tags = normalizeTags;
    }

    @BeforeInsert()
    createDate() {
        this.createdBy = new Date();
        this.updatedBy = new Date();
    }

    @BeforeUpdate()
    updateDate() {
        this.updatedBy = new Date();
    }
}
