import { ItemsCart } from "src/carts/entities/items-cart/items-cart.entity";
import { Favorite } from "src/favorites/entities/favorite.entity";
import { OrderItem } from "src/orders/entities/order-item.entity";
import { Product } from "src/products/entities/product.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(['product', 'model', 'color'])
export class SubProduct {
    @PrimaryGeneratedColumn('uuid')
    id!: string;
    
    @ManyToOne(
        () => Product,
        (product) => product.subProducts,
        { 
            onDelete: "CASCADE",
            nullable: false,
            orphanedRowAction: 'disable'
        }
    )
    @JoinColumn({ name: 'productId' })
    product?: Product;

    @Column({
        type: 'text',
        default: null,
        nullable: true
    })
    model?: string | null;

    @Column({
        type: 'text',
        default: null,
        nullable: true
    })
    color?: string | null;

    //Información adicional campo -> valor
    // @Column('text', {
    //     array: true,
    //     default: []
    // })
    // details?: string[];

    @Column({
        type: 'int',
        default: 0
    })
    stock?: number;

    @Column({
        type: 'decimal',
        precision: 6,
        scale: 2,
        default: 0
    })
    price?: number;

    @Column({
        type: 'int',
        default: 0
    })
    discount?: number;

    @Column('text', {
        array: true,
        default: []
    })
    images?: string[];

    @OneToMany(
        () => Favorite, 
        favorite => favorite.subProduct
    )
    favorites?: Favorite[];

    @OneToMany(
        () => ItemsCart, 
        itemCart => itemCart.subProduct
    )
    itemCart?: ItemsCart[];

    @OneToMany(
        () => OrderItem, 
        orderItem => orderItem.subProduct
    )
    orderItems?: OrderItem[];

    @Column('timestamp')
    createdBy?: Date;

    @Column('timestamp')
    updatedBy?: Date;

    @BeforeInsert()
    @BeforeUpdate()
    normalizeModel() {
        this.model = (this.model == '' || this.model == undefined || this.model == null) ? null : this.model;
    }

    @BeforeInsert()
    @BeforeUpdate()
    normalizeColor() {
        this.color = (this.color == '' || this.color == undefined || this.color == null) ? null : this.color;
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
