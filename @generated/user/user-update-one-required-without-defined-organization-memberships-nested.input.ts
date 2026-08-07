import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedOrganizationMembershipsInput } from './user-create-without-defined-organization-memberships.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedOrganizationMembershipsInput } from './user-create-or-connect-without-defined-organization-memberships.input';
import { UserUpsertWithoutDefinedOrganizationMembershipsInput } from './user-upsert-without-defined-organization-memberships.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutDefinedOrganizationMembershipsInput } from './user-update-to-one-with-where-without-defined-organization-memberships.input';

@InputType()
export class UserUpdateOneRequiredWithoutDefinedOrganizationMembershipsNestedInput {

    @Field(() => UserCreateWithoutDefinedOrganizationMembershipsInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedOrganizationMembershipsInput)
    create?: UserCreateWithoutDefinedOrganizationMembershipsInput;

    @Field(() => UserCreateOrConnectWithoutDefinedOrganizationMembershipsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedOrganizationMembershipsInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedOrganizationMembershipsInput;

    @Field(() => UserUpsertWithoutDefinedOrganizationMembershipsInput, {nullable:true})
    @Type(() => UserUpsertWithoutDefinedOrganizationMembershipsInput)
    upsert?: UserUpsertWithoutDefinedOrganizationMembershipsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutDefinedOrganizationMembershipsInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutDefinedOrganizationMembershipsInput)
    update?: UserUpdateToOneWithWhereWithoutDefinedOrganizationMembershipsInput;
}
