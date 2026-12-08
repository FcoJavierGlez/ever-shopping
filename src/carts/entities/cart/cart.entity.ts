import { User } from "src/auth/entities/user.entity";
import { Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ItemsCart } from "../items-cart/items-cart.entity";

@Entity()
export class Cart {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @OneToOne(
        () => User,
        user => user.cart
    )
    @JoinColumn()
    user?: User

    @OneToMany(
        () => ItemsCart,
        itemCart => itemCart.cart,
        { cascade: true }
    )
    items?: ItemsCart[];
    
}
