import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspScheduleAuditEventsInput } from './user-create-without-csp-schedule-audit-events.input';

@InputType()
export class UserCreateOrConnectWithoutCspScheduleAuditEventsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspScheduleAuditEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspScheduleAuditEventsInput)
    create!: UserCreateWithoutCspScheduleAuditEventsInput;
}
