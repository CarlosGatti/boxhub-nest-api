import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspScheduleUnitMembershipsInput } from './user-update-without-csp-schedule-unit-memberships.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspScheduleUnitMembershipsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspScheduleUnitMembershipsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspScheduleUnitMembershipsInput)
    data!: UserUpdateWithoutCspScheduleUnitMembershipsInput;
}
