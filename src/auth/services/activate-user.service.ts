import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateActivateUserDto } from '../dto/activateuser/create-activateuser.dto';
import { UpdateActivateUserDto } from '../dto/activateuser/update-activateuser.dto';
import { HandleError } from 'src/lib/handle-error.class';
import { InjectRepository } from '@nestjs/typeorm';
import { ActivateUser } from '../entities/activate-user.entity';
import { Repository } from 'typeorm';
import { UsersService } from './users.service';
import { UserStatus } from '../entities/user.entity';

@Injectable()
export class ActivateUserService {

    constructor(
        @InjectRepository(ActivateUser)
        private readonly activateUserRepository: Repository<ActivateUser>,
    ){}

    async create(createActivateUserDto: CreateActivateUserDto) {
        try {
            const activateUser = await this.activateUserRepository.create(createActivateUserDto);
            await this.activateUserRepository.save(activateUser);
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    findAll() {
        return `This action returns all activateuser`;
    }

    findOne(id: number) {
        return `This action returns a #${id} activateuser`;
    }

    async activate(code: string) {
        try {
            const activate = await this.activateUserRepository.findOneBy(
                {
                    code: code
                }
            );

            if (activate?.isActivated) 
                throw new BadRequestException(`Code don't validate`);

            const newActivateUser = await this.activateUserRepository.preload({
                ...activate,
                isActivated: true
            });

            await this.activateUserRepository.save(newActivateUser!);

            console.log(newActivateUser)

            return newActivateUser?.user;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    update(id: string, updateActivateUserDto: UpdateActivateUserDto) {
        return `This action updates a #${id} activateuser`;
    }

    remove(id: number) {
        return `This action removes a #${id} activateuser`;
    }
}
