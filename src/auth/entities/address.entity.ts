import { BeforeInsert, BeforeUpdate, Column, Entity, Index, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { User } from "./user.entity";

@Entity()
@Unique(['user', 'name'])
@Index(
    ['user'],
    {
        unique: true,
        where: '"isDefault" = true'
    }
)
export class Address {

    @PrimaryGeneratedColumn('uuid')
    id!: string;
    
    @ManyToOne(
        () => User,
        (user) => user.addresses,
        { 
            onDelete: "CASCADE",
            nullable: false,
            orphanedRowAction: 'disable'
        }
    )
    @JoinColumn({ name: 'userId' })
    user?: User;

    //Nombre asociado a la dirección: Casa, Trabajo, Casa padres, Casa playa...
    @Column('text')
    name!: string;

    @Column({ default: false })
    isDefault!: boolean;

    @Column('text')
    country!: string;

    @Column('text')
    province!: string;

    @Column('text')
    city!: string;

    @Column('text')
    postalCode!: string;

    @Column('text')
    address_1!: string;

    @Column( 'text', {default: null} )
    address_2?: string;

    @Column('text')
    phone!: string;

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
