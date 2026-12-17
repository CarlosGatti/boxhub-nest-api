import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventWhereInput } from './csp-schedule-audit-event-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleAuditEventArgs {

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    @Type(() => CspScheduleAuditEventWhereInput)
    where?: CspScheduleAuditEventWhereInput;
}
