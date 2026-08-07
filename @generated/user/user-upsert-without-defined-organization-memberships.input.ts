import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutDefinedOrganizationMembershipsInput } from './user-update-without-defined-organization-memberships.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedOrganizationMembershipsInput } from './user-create-without-defined-organization-memberships.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutDefinedOrganizationMembershipsInput {

    @Field(() => UserUpdateWithoutDefinedOrganizationMembershipsInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedOrganizationMembershipsInput)
    update!: UserUpdateWithoutDefinedOrganizationMembershipsInput;

    @Field(() => UserCreateWithoutDefinedOrganizationMembershipsInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedOrganizationMembershipsInput)
    create!: UserCreateWithoutDefinedOrganizationMembershipsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
