import { IsOptional } from "class-validator";
import { User } from "src/auth/entities/user.entity";
import { ItemsCart } from "src/carts/entities/items-cart/items-cart.entity";

export class CreateCartDto {
    @IsOptional()
    user?: User;

    @IsOptional()
    items?: ItemsCart[]
}
