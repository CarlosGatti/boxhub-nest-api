import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutClientsInput } from './defined-organization-create-without-clients.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutClientsInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutClientsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutClientsInput)
    create!: DefinedOrganizationCreateWithoutClientsInput;
}
