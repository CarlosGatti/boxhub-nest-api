import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateManyInput } from './csp-schedule-audit-event-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleAuditEventArgs {

    @Field(() => [CspScheduleAuditEventCreateManyInput], {nullable:false})
    @Type(() => CspScheduleAuditEventCreateManyInput)
    data!: Array<CspScheduleAuditEventCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
