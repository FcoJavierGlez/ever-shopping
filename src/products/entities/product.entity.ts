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

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    //El título del producto en la página
    @Column('text')
    title!: string;

    //El nombre del producto simplificado (añadir como tag)
    @Column('text', {
        unique: true
    })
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

    @Column({
        type: 'enum',
        enum: ProductCategory,
        default: ProductCategory.LIBROS
    })
    category!: ProductCategory;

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
