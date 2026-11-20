import { Controller, Get, Body, Patch, Param, Delete, ParseUUIDPipe,UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { UpdateUserDto } from '../dto';
import { Profile, User, UserStatus } from '../entities/user.entity';
import { Auth, GetUser } from '../decorators';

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
        @Param('id', ParseUUIDPipe) id: string,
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
        @Param('id', ParseUUIDPipe) id: string, 
        @GetUser() user: User,
        @Body() updateUserDto: UpdateUserDto
    ) {
        if ( user.id == id || user.profile?.includes( Profile.ADMIN ) )
            return this.usersService.update(id, updateUserDto, user);
        throw new UnauthorizedException("Permission denied");
    }

    @Delete(':id')
    remove(@Param('id', ParseUUIDPipe) id: string) {
        //return this.usersService.remove(id);
        return 'Pending to do';
    }
}
