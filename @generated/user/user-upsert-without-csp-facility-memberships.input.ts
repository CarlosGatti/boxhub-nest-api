import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspFacilityMembershipsInput } from './user-update-without-csp-facility-memberships.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspFacilityMembershipsInput } from './user-create-without-csp-facility-memberships.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspFacilityMembershipsInput {

    @Field(() => UserUpdateWithoutCspFacilityMembershipsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspFacilityMembershipsInput)
    update!: UserUpdateWithoutCspFacilityMembershipsInput;

    @Field(() => UserCreateWithoutCspFacilityMembershipsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspFacilityMembershipsInput)
    create!: UserCreateWithoutCspFacilityMembershipsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
