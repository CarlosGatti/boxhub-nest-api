import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventUpdateManyMutationInput } from './csp-schedule-audit-event-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventWhereInput } from './csp-schedule-audit-event-where.input';

@ArgsType()
export class UpdateManyCspScheduleAuditEventArgs {

    @Field(() => CspScheduleAuditEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleAuditEventUpdateManyMutationInput)
    data!: CspScheduleAuditEventUpdateManyMutationInput;

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    @Type(() => CspScheduleAuditEventWhereInput)
    where?: CspScheduleAuditEventWhereInput;
}
