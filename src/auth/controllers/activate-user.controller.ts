import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { ActivateUserService } from '../services/activate-user.service';
import { UpdateActivateUserDto } from '../dto/activateuser/update-activateuser.dto';
import { CreateActivateUserDto } from '../dto/activateuser/create-activateuser.dto';
import { UpdateUserDto } from '../dto/user/update-user.dto';

// @Controller('activateuser')
// export class ActivateUserController {
//   constructor(
//     private readonly activateUserService: ActivateUserService
//   ) {}

//   @Patch(':code')
//   activate(@Param('code', ParseUUIDPipe) code: string) {
//     return this.activateUserService.activate(code);
//   }
// }
