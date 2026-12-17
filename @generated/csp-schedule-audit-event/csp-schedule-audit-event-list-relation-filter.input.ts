import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventWhereInput } from './csp-schedule-audit-event-where.input';

@InputType()
export class CspScheduleAuditEventListRelationFilter {

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    every?: CspScheduleAuditEventWhereInput;

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    some?: CspScheduleAuditEventWhereInput;

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    none?: CspScheduleAuditEventWhereInput;
}
