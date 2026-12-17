import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspScheduleUnitMembershipsInput } from './user-create-without-csp-schedule-unit-memberships.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspScheduleUnitMembershipsInput } from './user-create-or-connect-without-csp-schedule-unit-memberships.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspScheduleUnitMembershipsInput {

    @Field(() => UserCreateWithoutCspScheduleUnitMembershipsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspScheduleUnitMembershipsInput)
    create?: UserCreateWithoutCspScheduleUnitMembershipsInput;

    @Field(() => UserCreateOrConnectWithoutCspScheduleUnitMembershipsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspScheduleUnitMembershipsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspScheduleUnitMembershipsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
