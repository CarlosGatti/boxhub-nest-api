import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutAuditEventsInput } from './csp-schedule-revision-update-without-audit-events.input';

@InputType()
export class CspScheduleRevisionUpdateToOneWithWhereWithoutAuditEventsInput {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionUpdateWithoutAuditEventsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutAuditEventsInput)
    data!: CspScheduleRevisionUpdateWithoutAuditEventsInput;
}
