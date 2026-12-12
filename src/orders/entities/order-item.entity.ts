import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Order } from "./order.entity";
import { SubProduct } from "src/products/entities/subproduct.entity";

@Entity()
@Unique(['order', 'subProduct'])
export class OrderItem {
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

    @Column()
    quantity!: number;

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
