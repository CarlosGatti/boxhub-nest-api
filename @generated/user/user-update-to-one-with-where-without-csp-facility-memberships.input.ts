import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspFacilityMembershipsInput } from './user-update-without-csp-facility-memberships.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspFacilityMembershipsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspFacilityMembershipsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspFacilityMembershipsInput)
    data!: UserUpdateWithoutCspFacilityMembershipsInput;
}
