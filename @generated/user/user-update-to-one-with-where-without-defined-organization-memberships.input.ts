import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutDefinedOrganizationMembershipsInput } from './user-update-without-defined-organization-memberships.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutDefinedOrganizationMembershipsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutDefinedOrganizationMembershipsInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedOrganizationMembershipsInput)
    data!: UserUpdateWithoutDefinedOrganizationMembershipsInput;
}
