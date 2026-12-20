import { BeforeInsert, BeforeUpdate, Column, Entity, Index, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { User } from "./user.entity";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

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
    @ApiProperty(
        {
            example: "Casa"
        }
    )
    @Column('text')
    name!: string;

    @ApiProperty(
        {
            example: true
        }
    )
    @Column({ default: false })
    isDefault!: boolean;

    @ApiProperty(
        {
            example: "España"
        }
    )
    @Column('text')
    country!: string;

    @ApiProperty(
        {
            example: "Córdoba"
        }
    )
    @Column('text')
    province!: string;

    @ApiProperty(
        {
            example: "Córdoba"
        }
    )
    @Column('text')
    city!: string;

    @ApiProperty(
        {
            example: "14014"
        }
    )
    @Column('text')
    postalCode!: string;

    @ApiProperty(
        {
            example: "Calle inventada nº 4, 2C"
        }
    )
    @Column('text')
    address_1!: string;

    @ApiPropertyOptional(
        {
            example: ""
        }
    )
    @Column( 'text', {default: null} )
    address_2?: string;

    @ApiProperty(
        {
            example: "999 99 99 99"
        }
    )
    @Column('text')
    phone!: string;

    @ApiProperty(
        {
            type: Date,
            example: new Date()
        }
    )
    @Column('timestamp')
    createdAt!: Date;

    @ApiProperty(
        {
            type: Date,
            example: new Date()
        }
    )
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
