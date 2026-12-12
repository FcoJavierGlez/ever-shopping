import { PartialType } from "@nestjs/mapped-types";
import { CreateAddressDto } from "src/auth/dto/address/create-address.dto";

export class CreateOrderDto extends PartialType(CreateAddressDto) {}
