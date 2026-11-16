import { BadRequestException, CanActivate, ExecutionContext, Injectable, InternalServerErrorException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { META_STATUS } from '../decorators/status-protected.decorator';

@Injectable()
export class StatusGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector
    ) {}
    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const validStatus: string = this.reflector.get( META_STATUS, context.getHandler() );

        if (!validStatus) 
            return true;
        
        const req = context.switchToHttp().getRequest();
        const user = req.user;

        if (!user)
            throw new InternalServerErrorException('User not found (request)');

        if ( user.status == validStatus )
            return true;

        throw new BadRequestException(`User ${user.name} need an account: ${validStatus}`);
    }
}
