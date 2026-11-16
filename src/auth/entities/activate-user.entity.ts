import { BeforeInsert, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { User } from "./user.entity";

import { v7 as uuidGen } from 'uuid';


@Entity()
@Unique(['user', 'code'])
export class ActivateUser {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(
        () => User,
        user => user.activateUser,
        { 
            onDelete: "CASCADE",
            nullable: false,
            orphanedRowAction: 'disable'
        }
    )
    @JoinColumn({ name: 'userId' })
    user?: User;

    @Column( 'uuid', { 
        unique: true 
    })
    code!: string;

    @Column('boolean',{
        default: false
    })
    isActivated!: boolean;

    @Column('timestamp')
    createdAt?: Date;

    @Column('timestamp')
    UpdatedAt?: Date;

    @BeforeInsert()
    normalize() {
        this.code = uuidGen();
        this.createdAt = new Date();
        this.UpdatedAt = new Date();
    }
}
