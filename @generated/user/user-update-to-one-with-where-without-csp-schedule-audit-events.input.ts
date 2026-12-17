import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspScheduleAuditEventsInput } from './user-update-without-csp-schedule-audit-events.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspScheduleAuditEventsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspScheduleAuditEventsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspScheduleAuditEventsInput)
    data!: UserUpdateWithoutCspScheduleAuditEventsInput;
}
