import { Encrypter } from "src/lib/encripter.class";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Address } from "./address.entity";
import { ActivateUser } from "./activate-user.entity";
import { Card } from "./card.entity";
import { Favorite } from "src/favorites/entities/favorite.entity";
import { Cart } from "src/carts/entities/cart/cart.entity";
import { Order } from "src/orders/entities/order.entity";
import { Review } from "src/reviews/entities/review.entity";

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

    @PrimaryGeneratedColumn('uuid')
    id!: string;
    
    @Column('text')
    name!: string;

    @Column('text')
    surname!: string;

    @Column('text', {
        unique: true
    })
    email!: string;

    @Column('text')
    password!: string;

    @Column(
        {
            type: 'enum',
            enum: UserStatus,
            default: UserStatus.PENDING
        }
    )
    status?: UserStatus;

    @Column(
        {
            type: 'enum',
            enum: Gender,
            default: null
        }
    )
    gender?: Gender | null;

    @Column(
        {
            type: 'enum',
            array: true,
            enum: Profile,
            default: [Profile.USER]
        }
    )
    profile?: Profile[];
    
    @Column('timestamp', {
        default: null
    })
    birthday?: Date | null;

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
