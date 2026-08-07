import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedOrganizationMembershipsInput } from './user-create-without-defined-organization-memberships.input';

@InputType()
export class UserCreateOrConnectWithoutDefinedOrganizationMembershipsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutDefinedOrganizationMembershipsInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedOrganizationMembershipsInput)
    create!: UserCreateWithoutDefinedOrganizationMembershipsInput;
}
