import { Controller, Post, Body, Patch, Param, ParseUUIDPipe } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto, LoginUserDto } from '../dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly usersService: UsersService
    ) {}

    /**
     * Valida que un email no esté ya registrado.
     * 
     * @param data Email que se desea validar
     * @returns True o false con la disponibilidad de usar el email enviado
     */
    @Post('checkemail')
    checkEmail(
        @Body() { email = '' }: Partial<LoginUserDto>
    ) {
        return this.usersService.checkEmail(email);
    }

    /**
     * Registra a un usuario
     * 
     * @param createUserDto Data con el usuario que se registra
     * @returns Data (parcial) del usuario registrado
     */
    @Post('register')
    register(
        @Body() createUserDto: CreateUserDto
    ) {
        return this.usersService.register(createUserDto);
    }

    /**
     * Realiza el login del usuario
     * 
     * @param loginUserDto Data necesaria para el login (email y password)
     * @returns Data (parcial) del usuario y token
     */
    @Post('login')
    login(
        @Body() loginUserDto: LoginUserDto
    ) {
        return this.usersService.login(loginUserDto);
    }

    /**
     * Activa a un usuario a partir de un código enviado por email
     * 
     * @param code Código de activación
     * @returns Data (parcial) del usuario
     */
    @Patch('activate/:code')
    activate(
        @Param('code', ParseUUIDPipe) code: string
    ) {
        return this.usersService.activate(code);
    }
}
