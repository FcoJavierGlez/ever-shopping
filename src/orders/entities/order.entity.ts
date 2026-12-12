import { User } from "src/auth/entities/user.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { OrderItem } from "./order-item.entity";

export enum OrderStatus {
  PENDING = "PENDING",
  PROCESSING = "PROCESSING",
  DISPATCHED = "DISPATCHED",
  IN_TRANSIT = "IN_TRANSIT",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
  REFUNDED = "REFUNDED"
}

@Entity()
export class Order {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(
        () => User, 
        user => user.orders, {
        nullable: false,
    })
    @JoinColumn({ name: 'userId' })
    user!: User;

    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING,
    })
    status!: OrderStatus;

    @Column({ length: 50 })
    country!: string;

    @Column({ length: 50 })
    province!: string;

    @Column({ length: 50 })
    city!: string;

    @Column({ length: 15 })
    postalCode!: string;

    @Column({ 
        name: 'address_1', 
        length: 100
    })
    address_1!: string;

    @Column({ 
        name: 'address_2', 
        length: 100, 
        nullable: true,
        default: null
    })
    address_2?: string;

    @Column({ length: 30 })
    phone!: string;

    @OneToMany(
        () => OrderItem, 
        item => item.order, 
        {
            cascade: ['insert'],
        }
    )
    items!: OrderItem[];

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
