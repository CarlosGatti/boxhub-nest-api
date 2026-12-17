import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspScheduleUnitMembershipsInput } from './user-create-without-csp-schedule-unit-memberships.input';

@InputType()
export class UserCreateOrConnectWithoutCspScheduleUnitMembershipsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspScheduleUnitMembershipsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspScheduleUnitMembershipsInput)
    create!: UserCreateWithoutCspScheduleUnitMembershipsInput;
}
