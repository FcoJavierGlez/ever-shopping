
import { applyDecorators, UseGuards } from '@nestjs/common';
import { Profile } from '../entities/user.entity';
import { RoleProtected } from './role-protected.decorator';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from '../guards/user-role.guard';

export function Auth(...profiles: Profile[]) {
  return applyDecorators(
    RoleProtected( ...profiles ),
    UseGuards(AuthGuard(), UserRoleGuard),
  );
}
