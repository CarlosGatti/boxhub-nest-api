import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutClientsInput } from './defined-organization-create-without-clients.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutClientsInput } from './defined-organization-create-or-connect-without-clients.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutClientsInput {

    @Field(() => DefinedOrganizationCreateWithoutClientsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutClientsInput)
    create?: DefinedOrganizationCreateWithoutClientsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutClientsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutClientsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutClientsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
