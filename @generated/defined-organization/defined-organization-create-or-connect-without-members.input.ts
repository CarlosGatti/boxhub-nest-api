import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutMembersInput } from './defined-organization-create-without-members.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutMembersInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutMembersInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutMembersInput)
    create!: DefinedOrganizationCreateWithoutMembersInput;
}
