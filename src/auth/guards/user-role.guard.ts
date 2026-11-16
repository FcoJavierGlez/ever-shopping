import { BadRequestException, CanActivate, ExecutionContext, Injectable, InternalServerErrorException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { META_ROLES } from '../decorators/role-protected.decorator';

@Injectable()
export class UserRoleGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector
    ) {}
    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const validRoles: string[] = this.reflector.get( META_ROLES, context.getHandler() );

        if (!validRoles || validRoles.length === 0) 
            return true;
        
        const req = context.switchToHttp().getRequest();
        const user = req.user;

        if (!user)
            throw new InternalServerErrorException('User not found (request)');

        for (const rol of user.profile) {
            if ( validRoles.includes( rol ) )
                return true;
        }

        throw new BadRequestException(`User ${user.name} need a valid role: ${validRoles.join(", ")}`);
    }
}
