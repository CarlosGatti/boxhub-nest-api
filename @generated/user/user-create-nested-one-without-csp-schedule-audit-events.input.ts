import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspScheduleAuditEventsInput } from './user-create-without-csp-schedule-audit-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspScheduleAuditEventsInput } from './user-create-or-connect-without-csp-schedule-audit-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspScheduleAuditEventsInput {

    @Field(() => UserCreateWithoutCspScheduleAuditEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspScheduleAuditEventsInput)
    create?: UserCreateWithoutCspScheduleAuditEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspScheduleAuditEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspScheduleAuditEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspScheduleAuditEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
