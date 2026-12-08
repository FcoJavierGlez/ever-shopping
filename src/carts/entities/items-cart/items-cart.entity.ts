import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Cart } from "../cart/cart.entity";
import { SubProduct } from "src/products/entities/subproduct.entity";

@Entity()
@Unique(['cart', 'subProduct'])
export class ItemsCart {

    @PrimaryGeneratedColumn('uuid')
    id!: string;
    
    @ManyToOne(
        () => Cart,
        cart => cart.items
    )
    cart?: Cart

    @ManyToOne(
        () => SubProduct,
        subProduct => subProduct.itemCart
    )
    subProduct?: SubProduct

    @Column()
    quantity!: number;
    
}
