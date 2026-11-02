import { PartialType } from '@nestjs/mapped-types';
import { CreateSubProductDto } from './create-subproduct.dto';

export class UpdateSubProductDto extends PartialType(CreateSubProductDto) {}
