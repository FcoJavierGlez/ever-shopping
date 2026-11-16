import { SetMetadata } from '@nestjs/common';
import { Profile } from '../entities/user.entity';

export const META_ROLES = "profile";

export const RoleProtected = (...args: Profile[]) => {
    return SetMetadata(META_ROLES, args);
}
