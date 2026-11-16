import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, UseGuards, Req, Headers, SetMetadata, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto, UpdateUserDto, LoginUserDto } from '../dto';
import { AuthGuard } from '@nestjs/passport';
import { Profile, User, UserStatus } from '../entities/user.entity';
import { IncomingHttpHeaders } from 'http';
import { UserRoleGuard } from '../guards/user-role.guard';
import { Auth, GetUser, RawHeaders, RoleProtected, Status } from '../decorators';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    /**
     * Ruta para Obtener la lista completa de usuarios (solo Admin)
     */
    @Get()
    @Auth( Profile.ADMIN )
    findAll() {
        return this.usersService.findAll();
    }

    /**
     * Obtener un usuario. Podrá ser obtenido por el propio usuario o por un Admin
     * Tanto los perfiles "Management" como los perfiles "Admin" incluyen un perfil "User"
     * 
     * @param id ID del usuario buscado
     * @returns El usuario solicitado
     */
    @Get(':id')
    @Auth( Profile.USER )
    findOne(
        @Param('id') id: string,
        @GetUser() user: User
    ) {
        if ( user.id == id || user.profile?.includes( Profile.ADMIN ) )
            return this.usersService.findOne(id);
        throw new UnauthorizedException("Permission denied");
    }

    /**
     * Actualiza un usuario concreto. Esta acción podrá ser realizada por el propio usuario
     * o, en su defecto, por un usuario administrador.
     * 
     * @param id ID del usuario a actualizar
     * @param user El usuario que está ejecutando esta petición (para comprobar si es Admin)
     * @param updateUserDto Data que se desea actualizar en el usuario
     * @returns Usuario con la data actualizada
     */
    @Patch(':id')
    @Auth( Profile.USER )
    update(
        @Param('id') id: string, 
        @GetUser() user: User,
        @Body() updateUserDto: UpdateUserDto
    ) {
        if ( user.id == id || user.profile?.includes( Profile.ADMIN ) )
            return this.usersService.update(id, updateUserDto, user);
        throw new UnauthorizedException("Permission denied");
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        //return this.usersService.remove(id);
        return 'Pending to do';
    }
}
