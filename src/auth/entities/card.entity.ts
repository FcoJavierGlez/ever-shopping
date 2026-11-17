import { BeforeInsert, BeforeUpdate, Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { User } from "./user.entity";

@Entity()
@Unique(['user', 'name'])
@Index(['hash'], { unique: true })
@Index(
    ['user'],
    {
        unique: true,
        where: '"isDefault" = true'
    }
)
export class Card {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(
        () => User,
        (user) => user.cards,
        { 
            onDelete: "CASCADE",
            nullable: false,
            orphanedRowAction: 'disable'
        }
    )
    @JoinColumn({ name: 'userId' })
    user!: User;

    @Column({ unique: true })
    hash!: string;

    @Column('text')
    name!: string;

    @Column({ default: false })
    isDefault!: boolean;

    @Column('text')
    number!: string;

    @Column('text')
    cvc!: string;
    
    @Column({ type: 'date'})
    expire!: Date;

    @Column('timestamp')
    createdAt!: Date;

    @Column('timestamp')
    updatedAt!: Date;

    @BeforeInsert()
    createDate() {
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    @BeforeUpdate()
    updateDate() {
        this.updatedAt = new Date();
    }
}
