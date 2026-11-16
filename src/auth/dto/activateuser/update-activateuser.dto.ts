import { PartialType } from '@nestjs/mapped-types';
import { CreateActivateUserDto } from './create-activateuser.dto';

export class UpdateActivateUserDto extends PartialType(CreateActivateUserDto) {}
