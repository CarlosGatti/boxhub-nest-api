import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspScheduleAuditEventsInput } from './user-update-without-csp-schedule-audit-events.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspScheduleAuditEventsInput } from './user-create-without-csp-schedule-audit-events.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspScheduleAuditEventsInput {

    @Field(() => UserUpdateWithoutCspScheduleAuditEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspScheduleAuditEventsInput)
    update!: UserUpdateWithoutCspScheduleAuditEventsInput;

    @Field(() => UserCreateWithoutCspScheduleAuditEventsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspScheduleAuditEventsInput)
    create!: UserCreateWithoutCspScheduleAuditEventsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
