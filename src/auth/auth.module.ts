import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './services/users.service';
import { UsersController } from './controllers/users.controller';
import { AddressesController } from './controllers/addresses.controller';
import { AddressesService } from './services/addresses.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Address } from './entities/address.entity';
import { CardsController } from './controllers/cards.controller';
import { CardsService } from './services/cards.service';
import { Card } from './entities/card.entity';
// import { ActivateUserController } from './controllers/activate-user.controller';
import { ActivateUserService } from './services/activate-user.service';
import { ActivateUser } from './entities/activate-user.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from 'src/strategies/jwt.strategy';
import { AuthController } from './controllers/auth.controller';

@Module({
    controllers: [
        AuthController,
        UsersController,
        AddressesController,
        CardsController
    ],
    providers: [
        UsersService,
        AddressesService,
        CardsService,
        ActivateUserService,
        JwtStrategy
    ],
    imports: [
        ConfigModule,
        TypeOrmModule.forFeature(
            [
                User,
                Address,
                Card,
                ActivateUser
            ]
        ),
        PassportModule.register( {defaultStrategy: 'jwt'} ),
        JwtModule.registerAsync({
            imports: [ ConfigModule ],
            inject: [ ConfigService ],
            useFactory: ( configService: ConfigService ) => { 
                return {
                    secret: configService.get('JWT_SECRET'),
                    signOptions: {
                        expiresIn: '2h'
                    }
                }
            }
        }),
        JwtModule.register({
            secret: process.env.JWT_SECRET,
            signOptions: {
                expiresIn: '2h'
            }
        })
    ],
    exports: [AuthModule, JwtStrategy, PassportModule, JwtModule]
})
export class AuthModule {}
