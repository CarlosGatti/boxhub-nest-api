import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspScheduleAuditEventsInput } from './user-create-without-csp-schedule-audit-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspScheduleAuditEventsInput } from './user-create-or-connect-without-csp-schedule-audit-events.input';
import { UserUpsertWithoutCspScheduleAuditEventsInput } from './user-upsert-without-csp-schedule-audit-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspScheduleAuditEventsInput } from './user-update-to-one-with-where-without-csp-schedule-audit-events.input';

@InputType()
export class UserUpdateOneRequiredWithoutCspScheduleAuditEventsNestedInput {

    @Field(() => UserCreateWithoutCspScheduleAuditEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspScheduleAuditEventsInput)
    create?: UserCreateWithoutCspScheduleAuditEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspScheduleAuditEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspScheduleAuditEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspScheduleAuditEventsInput;

    @Field(() => UserUpsertWithoutCspScheduleAuditEventsInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspScheduleAuditEventsInput)
    upsert?: UserUpsertWithoutCspScheduleAuditEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspScheduleAuditEventsInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspScheduleAuditEventsInput)
    update?: UserUpdateToOneWithWhereWithoutCspScheduleAuditEventsInput;
}
