import { Encrypter } from "src/lib/encripter.class";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Address } from "./address.entity";
import { ActivateUser } from "./activate-user.entity";
import { Card } from "./card.entity";
import { Favorite } from "src/favorites/entities/favorite.entity";
import { Cart } from "src/carts/entities/cart/cart.entity";
import { Order } from "src/orders/entities/order.entity";
import { Review } from "src/reviews/entities/review.entity";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export enum UserStatus {
    PENDING = "Pending",
    ACTIVE = "Active",
    BAN = "Ban"
}

export enum Gender {
    MAN = "Man",
    WOMAN = "Woman"
}

export enum Profile {
    USER = "User",
    MANAGEMENT = "Management",
    ADMIN = "Admin"
}


@Entity()
export class User {

    @ApiProperty(
        {
            example: "550e8400-e29b-41d4-a716-446655440000"
        }
    )
    @PrimaryGeneratedColumn('uuid')
    id!: string;
    
    @ApiProperty(
        {
            example: "Fernando"
        }
    )
    @Column('text')
    name!: string;

    @ApiProperty(
        {
            example: "De la Cruz"
        }
    )
    @Column('text')
    surname!: string;

    @ApiProperty(
        {
            uniqueItems: true,
            example: "fernando.delacruz@gmail.com"
        }
    )
    @Column('text', {
        unique: true
    })
    email!: string;

    @ApiProperty(
        {
            minimum: 6,
            maximum: 32,
            description: "The password must have a Uppercase, lowercase letter and a number. MinLength 6 and MaxLength 32",
            example: "g2h4TpqS2X0z"
        }
    )
    @Column('text')
    password!: string;

    @ApiProperty(
        {
            type: String,
            enum: Object.values(UserStatus),
            default: UserStatus.PENDING
        }
    )
    @Column(
        {
            type: 'enum',
            enum: UserStatus,
            default: UserStatus.PENDING
        }
    )
    status?: UserStatus;

    @ApiProperty(
        {
            enum: Object.values(Gender),
            nullable: true,
            default: null
        }
    )
    @Column(
        {
            type: 'enum',
            enum: Gender,
            default: null
        }
    )
    gender?: Gender | null;

    @ApiProperty(
        {
            enum: Profile,
            isArray: true,
            default: Profile.USER,
            example: [Profile.USER, Profile.MANAGEMENT]
        }
    )
    @Column(
        {
            type: 'enum',
            array: true,
            enum: Profile,
            default: [Profile.USER]
        }
    )
    profile?: Profile[];
    
    @ApiPropertyOptional(
        {
            type: Date,
            nullable: true,
            default: null,
            example: new Date()
        }
    )
    @Column('timestamp', {
        default: null
    })
    birthday?: Date | null;

    @ApiPropertyOptional(
        {
            type: Date,
            nullable: true,
            default: null,
            example: new Date()
        }
    )
    @Column('timestamp', {
        default: null
    })
    lastConnection?: Date | null;

    @OneToMany(
        () => ActivateUser,
        activateUser => activateUser.user
    )
    activateUser?: ActivateUser[];

    @OneToMany(
        () => Address,
        address => address.user, 
        { cascade: ['insert', 'update'] }
    )
    addresses?: Address[];

    @OneToMany(
        () => Card,
        card => card.user, 
        { cascade: ['insert', 'update'] }
    )
    cards?: Card[];

    @OneToMany(
        () => Favorite, 
        favorite => favorite.user
    )
    favorites?: Favorite[];

    @OneToOne(
        () => Cart,
        cart => cart.user
    )
    cart?: Cart;

    @OneToMany(
        () => Order,
        order => order.user
    )
    orders?: Order[];

    @OneToMany(
        () => Review,
        review => review.user
    )
    reviews?: Review[];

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

    @BeforeInsert()
    normalizeEmail() {
        this.email = this.email.toLowerCase().trim();
    }

    @BeforeInsert()
    @BeforeUpdate()
    encryptPassword() {
        if (!this.password || this.password == "") return;
        this.password = Encrypter.encrypt( this.password );
    }
}
