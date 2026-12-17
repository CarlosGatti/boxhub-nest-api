import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateManyRevisionInput } from './csp-schedule-audit-event-create-many-revision.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAuditEventCreateManyRevisionInputEnvelope {

    @Field(() => [CspScheduleAuditEventCreateManyRevisionInput], {nullable:false})
    @Type(() => CspScheduleAuditEventCreateManyRevisionInput)
    data!: Array<CspScheduleAuditEventCreateManyRevisionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
