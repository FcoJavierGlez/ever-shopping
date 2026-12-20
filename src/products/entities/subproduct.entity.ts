import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { ItemsCart } from "src/carts/entities/items-cart/items-cart.entity";
import { Favorite } from "src/favorites/entities/favorite.entity";
import { OrderItem } from "src/orders/entities/order-item.entity";
import { Product } from "src/products/entities/product.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(['product', 'model', 'color'])
export class SubProduct {

    @ApiProperty(
        {
            type: String,
            example: "550e8400-e29b-41d4-a716-446655440000"
        }
    )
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

    @ApiPropertyOptional({
        type: String,
        example: "Tapa dura",
        nullable: true,
        default: null
    })
    @Column({
        type: 'text',
        default: null,
        nullable: true
    })
    model?: string | null;

    @ApiPropertyOptional({
        type: String,
        example: null,
        nullable: true,
        default: null
    })
    @Column({
        type: 'text',
        default: null,
        nullable: true
    })
    color?: string | null;

    @ApiProperty({
        type: Number,
        example: 48
    })
    @Column({
        type: 'int',
        default: 0,
    })
    stock?: number;

    @ApiProperty({
        type: Number,
        example: 24.95
    })
    @Column({
        type: 'decimal',
        precision: 6,
        scale: 2,
        default: 0
    })
    price?: number;

    @ApiPropertyOptional({
        type: Number,
        minimum: 0,
        maximum: 100,
        example: 5
    })
    @Column({
        type: 'int',
        default: 0
    })
    discount?: number;

    @ApiPropertyOptional({
        type: [String],
        example: [
            "6546514845649685456.jpg",
            "6549849814654165465.jpg",
            "8776510987146051651.jpg",
            "6546501490865416574.jpg"
        ],
        default: []
    })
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
    normalizeSubProduct() {
        this.model = (this.model == '' || this.model == undefined || this.model == null) ? null : this.model;
        this.color = (this.color == '' || this.color == undefined || this.color == null) ? null : this.color;
        this.discount = (this.discount == undefined || this.discount == null) ? 0 : this.discount;
        this.images = (this.images?.length == 0 || this.images == undefined || this.images == null) ? [] : this.images;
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
