import { User } from "src/auth/entities/user.entity";
import { SubProduct } from "src/products/entities/subproduct.entity";
import { Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";

@Entity()
export class Favorite {

    @PrimaryColumn({ type: 'uuid' })
    userId!: string;

    @PrimaryColumn({ type: 'uuid' })
    subProductId!: string;

    @ManyToOne(
        () => User, 
        user => user.favorites
    )
    @JoinColumn({ name: 'userId' })
    user!: User;

    @ManyToOne(
        () => SubProduct, 
        subProduct => subProduct.favorites
    )
    @JoinColumn({ name: 'subProductId' })
    subProduct!: SubProduct;

}
