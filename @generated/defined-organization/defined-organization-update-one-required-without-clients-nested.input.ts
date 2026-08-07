import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutClientsInput } from './defined-organization-create-without-clients.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutClientsInput } from './defined-organization-create-or-connect-without-clients.input';
import { DefinedOrganizationUpsertWithoutClientsInput } from './defined-organization-upsert-without-clients.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutClientsInput } from './defined-organization-update-to-one-with-where-without-clients.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutClientsNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutClientsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutClientsInput)
    create?: DefinedOrganizationCreateWithoutClientsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutClientsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutClientsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutClientsInput;

    @Field(() => DefinedOrganizationUpsertWithoutClientsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutClientsInput)
    upsert?: DefinedOrganizationUpsertWithoutClientsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutClientsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutClientsInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutClientsInput;
}
