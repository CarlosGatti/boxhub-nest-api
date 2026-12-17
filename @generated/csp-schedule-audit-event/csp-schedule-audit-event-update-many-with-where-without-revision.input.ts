import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventScalarWhereInput } from './csp-schedule-audit-event-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventUpdateManyMutationInput } from './csp-schedule-audit-event-update-many-mutation.input';

@InputType()
export class CspScheduleAuditEventUpdateManyWithWhereWithoutRevisionInput {

    @Field(() => CspScheduleAuditEventScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleAuditEventScalarWhereInput)
    where!: CspScheduleAuditEventScalarWhereInput;

    @Field(() => CspScheduleAuditEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleAuditEventUpdateManyMutationInput)
    data!: CspScheduleAuditEventUpdateManyMutationInput;
}
