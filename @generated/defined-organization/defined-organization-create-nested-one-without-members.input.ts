import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutMembersInput } from './defined-organization-create-without-members.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutMembersInput } from './defined-organization-create-or-connect-without-members.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutMembersInput {

    @Field(() => DefinedOrganizationCreateWithoutMembersInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutMembersInput)
    create?: DefinedOrganizationCreateWithoutMembersInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutMembersInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutMembersInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutMembersInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
