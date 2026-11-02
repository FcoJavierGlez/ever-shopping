import { SubProduct } from "src/subproducts/entities/subproduct.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

export enum ProductCategory {
    LIBROS = "Libros",
    CINE = "Cine",
    ELECTRONICA = "Electrónica",
    INFORMATICA = "Informática",
    VIDEOJUEGOS = "Videojuegos",
    HOGAR = "Hogar",
    MODA = "Moda",
    PAPELERIA = "Papelería",
}

@Entity()
export class Product {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    //El título del producto en la página
    @Column('text')
    title!: string;

    //El nombre del producto simplificado (añadir como tag)
    @Column('text')
    name!: string;

    @Column('text')
    brand!: string;

    //Descripción agrega párrafos
    @Column('text', {
        array: true,
        default: []
    })
    description?: string[];

    //About detalla el producto en formato lista
    @Column('text', {
        array: true,
        default: []
    })
    about?: string[];
    
    // details varchar(300) [note: 'Opcional']

    @Column({
        type: 'enum',
        enum: ProductCategory,
        default: ProductCategory.LIBROS
    })
    category!: ProductCategory;

    @Column({
        type: 'text',
        default: ''
    })
    modelType?: string;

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
        { cascade: true }
    )
    subProducts?: SubProduct[];
}
