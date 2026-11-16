import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';

import { CreateUserDto, UpdateUserDto, LoginUserDto } from '../dto';
import { Profile, User, UserStatus } from '../entities/user.entity';

import { HandleError } from 'src/lib/handle-error.class';
import { ActivateUserService } from './activate-user.service';
import { Encrypter } from 'src/lib/encripter.class';
import { JwtPayload } from '../interfaces/jwt-payload.interface';


@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly activateUserService: ActivateUserService,
        private readonly jwtService: JwtService
    ){}

    async checkEmail(email: string) {
        try {
            const emailAvailable = await this.userRepository.findOneBy( { email } );
            return { emailAvailable: emailAvailable == null };
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    async register(createUserDto: CreateUserDto) {
        try {
            const newUser = await this.userRepository.create( createUserDto );
            
            await this.userRepository.save(newUser);

            await this.activateUserService.create(
                { 
                    user: newUser,
                    code: "",
                    isActivated: false
                }
            );

            //TODO enviar email de activación

            return {
                name: newUser.name,
                email: newUser.email,
                status: newUser.status
            };
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    async login(loginUserDto: LoginUserDto) {
        const { email, password } = loginUserDto;
        try {
            const user = await this.userRepository.findOne( 
                {
                    where: {
                        email: email.toLocaleLowerCase()
                    },
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        status: true,
                        profile: true,
                        password: true
                    }
                }
             );

            if ( !user || password != Encrypter.decrypt( user?.password! ) ) 
                throw new UnauthorizedException("Wrong credentials");

            if ( user.status != "Active" )
                throw new UnauthorizedException("User is inactive")

            await this.userRepository.update( user.id, { lastConnection: new Date() } )

            return {
                name: user.name,
                email: user.email,
                status: user.status,
                profile: user.profile,
                token: this.getJwtToken( { id: user.id } )
            };
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    async activate(code: string) {
        try {
            await this.activateUserService.activate(code);

            const user = await this.userRepository.findOneBy(
                {
                    activateUser: {
                        code: code
                    }
                }
            );

            if (user?.status != UserStatus.PENDING)
                throw new BadRequestException(`User is already actived`);

            const { password, ...rest } = user;

            const preparedUser = await this.userRepository.preload( {
                ...user,
                password: Encrypter.decrypt(user.password),
                status: UserStatus.ACTIVE
            });
            
            await this.userRepository.save(preparedUser!);

            return {
                name: user.name,
                email: user.email,
                status: UserStatus.ACTIVE,
                profile: user.profile
            };
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    async findAll() {
        try {
            const users = await this.userRepository.find();
            return users;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    async findOne(id: string) {
        try {
            const user = await this.userRepository.findOneBy({id});
            return {
                ...user,
                password: Encrypter.decrypt(user?.password!)
            }
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    async update(id: string, updateUserDto: UpdateUserDto, user: User) {
        let { profile, ...restUser } = updateUserDto;

        try {
            const dataUser = await this.userRepository.findOneBy( { id } );

            if (!dataUser) 
                throw new NotFoundException(`User with id '${id}' not found`);

            profile = !user.profile?.includes(Profile.ADMIN) ? dataUser?.profile : profile;
            restUser.password = !restUser.password ? Encrypter.decrypt(dataUser?.password) : restUser.password;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }

        const userUpdated = await this.userRepository.preload(
            {
                id,
                ...restUser,
                profile
            }
        );

        if (!userUpdated) 
            throw new NotFoundException(`User with id '${id}' not found`);

        try {
            const result = await this.userRepository.save( userUpdated );

            return result;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    async remove(id: string) {
        return `This action removes a #${id} user`;
    }

    private getJwtToken( payload: JwtPayload ) {
        const token = this.jwtService.sign( payload );
        return token;
    }
}
