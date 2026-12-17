import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspScheduleUnitMembershipsInput } from './user-update-without-csp-schedule-unit-memberships.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspScheduleUnitMembershipsInput } from './user-create-without-csp-schedule-unit-memberships.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspScheduleUnitMembershipsInput {

    @Field(() => UserUpdateWithoutCspScheduleUnitMembershipsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspScheduleUnitMembershipsInput)
    update!: UserUpdateWithoutCspScheduleUnitMembershipsInput;

    @Field(() => UserCreateWithoutCspScheduleUnitMembershipsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspScheduleUnitMembershipsInput)
    create!: UserCreateWithoutCspScheduleUnitMembershipsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
