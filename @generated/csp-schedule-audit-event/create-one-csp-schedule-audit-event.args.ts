import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateInput } from './csp-schedule-audit-event-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleAuditEventArgs {

    @Field(() => CspScheduleAuditEventCreateInput, {nullable:false})
    @Type(() => CspScheduleAuditEventCreateInput)
    data!: CspScheduleAuditEventCreateInput;
}
