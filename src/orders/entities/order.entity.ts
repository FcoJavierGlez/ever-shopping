import { User } from "src/auth/entities/user.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { OrderItem } from "./order-item.entity";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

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
    @ApiProperty(
        {
            example: "846f7965-544b-4e83-afe9-6d0743635bc3"
        }
    )
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(
        () => User, 
        user => user.orders, {
        nullable: false,
    })
    @JoinColumn({ name: 'userId' })
    user!: User;

    @ApiProperty(
        {
            example: OrderStatus.PENDING
        }
    )
    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING,
    })
    status!: OrderStatus;

    @ApiProperty(
        {
            example: "España"
        }
    )
    @Column({ length: 50 })
    country!: string;

    @ApiProperty(
        {
            example: "Córdoba"
        }
    )
    @Column({ length: 50 })
    province!: string;

    @ApiProperty(
        {
            example: "Córdoba"
        }
    )
    @Column({ length: 50 })
    city!: string;

    @ApiProperty(
        {
            example: "14014"
        }
    )
    @Column({ length: 15 })
    postalCode!: string;

    @ApiProperty(
        {
            example: "Calle inventada nº 4, 2C"
        }
    )
    @Column({ 
        name: 'address_1', 
        length: 100
    })
    address_1!: string;

    @ApiPropertyOptional(
        {
            nullable: true,
            default: null,
            example: null
        }
    )
    @Column({ 
        name: 'address_2', 
        length: 100, 
        nullable: true,
        default: null
    })
    address_2?: string;

    @ApiProperty(
        {
            example: "999 99 99 99"
        }
    )
    @Column({ length: 30 })
    phone!: string;

    @ApiProperty(
        {
            type: () => OrderItem,
            isArray: true
        }
    )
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
