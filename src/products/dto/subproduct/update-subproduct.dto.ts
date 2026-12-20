import { PartialType } from '@nestjs/swagger';
import { CreateSubProductDto } from './create-subproduct.dto';

export class UpdateSubProductDto extends PartialType(CreateSubProductDto) {}
