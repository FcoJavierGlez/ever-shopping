import { PartialType } from '@nestjs/mapped-types';
import { CreateItemsCartDto } from './create-items-cart.dto';

export class UpdateItemsCartDto extends PartialType(CreateItemsCartDto) {}
