import { Controller, Post, Body, Patch, Param, ParseUUIDPipe } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto, LoginUserDto } from '../dto';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Profile, User, UserStatus } from '../entities/user.entity';

function getPropertiesSchema() {
    return {
        name: {
            type: 'string',
            example: 'Fernando'
        },
        email: {
            type: 'string',
            example: 'fernando.delacruz@gmail.com'
        },
        status: {
            type: 'string',
            enum: Object.values(UserStatus),
            example: UserStatus.ACTIVE,
        },
        profile: {
            type: 'string',
            enum: Object.values(Profile),
            example: Profile.USER,
        },
        token: {
            type: 'string',
            example: 'eyJhbGciOiJIUzI1NiIs...'
        }
    }
}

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
    
    @ApiOperation({
        summary: 'Comprobar disponibilidad del email',
        description: 'Verifica que un email no haya sido registrado antes y esté disponible.',
    })
    @ApiResponse( { status: 201, description: 'Check available email', type: Boolean } )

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

    @ApiOperation({
        summary: 'Registro de un usuario',
        description: 'Registro de un usuario.',
    })
    @ApiResponse( { status: 201, description: 'User has been registered', type: User } )
    @ApiBody( { type: CreateUserDto } )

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

    @ApiOperation({
        summary: 'Iniciar sesión como usuario',
        description: 'Iniciar sesión como usuario.',
    })
    @ApiResponse( 
        { status: 201, 
            description: 'User is login', 
            schema: {
                type: 'object',
                properties: getPropertiesSchema()
            } 
        })
    @ApiBody( { type: LoginUserDto } )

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

    @ApiOperation({
        summary: 'Activación de un usuario',
        description: 'Activación de un usuario.',
    })
    @ApiResponse( { status: 201, description: 'User has been activated', type: User } )
    @ApiBody( { type: CreateUserDto } )

    activate(
        @Param('code', ParseUUIDPipe) code: string
    ) {
        return this.usersService.activate(code);
    }
}
