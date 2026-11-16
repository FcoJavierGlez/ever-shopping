import { applyDecorators, UseGuards } from '@nestjs/common';
import { UserStatus } from '../entities/user.entity';
import { AuthGuard } from '@nestjs/passport';
import { StatusProtected } from './status-protected.decorator';
import { StatusGuard } from '../guards/status.guard';

export function Status(status: UserStatus) {
  return applyDecorators(
    StatusProtected( status ),
    UseGuards(AuthGuard(), StatusGuard),
  );
}