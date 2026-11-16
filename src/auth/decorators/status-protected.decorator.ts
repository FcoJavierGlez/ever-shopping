import { SetMetadata } from '@nestjs/common';
import { UserStatus } from '../entities/user.entity';

export const META_STATUS = "status";

export const StatusProtected = ( status: UserStatus ) => {
    return SetMetadata(META_STATUS, status);
}
