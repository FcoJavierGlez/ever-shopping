import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Order } from "./order.entity";
import { SubProduct } from "src/products/entities/subproduct.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity()
@Unique(['order', 'subProduct'])
export class OrderItem {
    @ApiProperty(
        {
            example: "f0482cb6-a09f-4f22-9098-da5e3f449caf"
        }
    )
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(
        () => Order, 
        order => order.items, 
        {
            nullable: false,
            onDelete: 'CASCADE',
        }
    )
    @JoinColumn({ name: 'orderId' })
    order!: Order;

    @ManyToOne(
        () => SubProduct, 
        subProduct => subProduct.orderItems, 
        {
            nullable: false,
            onDelete: 'SET NULL',
        }
    )
    @JoinColumn({ name: 'subProductId' })
    subProduct!: SubProduct;

    @ApiProperty(
        {
            example: 2
        }
    )
    @Column()
    quantity!: number;

    @ApiProperty(
        {
            example: 24.95
        }
    )
    @Column({
        type: 'decimal',
        precision: 6,
        scale: 2,
        default: 0
    })
    price!: number;

    @ApiProperty(
        {
            example: 5
        }
    )
    @Column({
        type: 'int',
        default: 0
    })
    discount!: number;

    @ApiProperty(
        {
            description: "Resultado de aplicar el descuento al precio del artículo",
            example: 23.70
        }
    )
    @Column({
        type: 'decimal',
        precision: 6,
        scale: 2,
        default: 0
    })
    finalPrice!: number;

    @Column('timestamp')
    createdAt!: Date;

    @Column('timestamp')
    updatedAt!: Date;

    @BeforeInsert()
    createDate() {
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    @BeforeUpdate()
    updateDate() {
        this.updatedAt = new Date();
    }
}
