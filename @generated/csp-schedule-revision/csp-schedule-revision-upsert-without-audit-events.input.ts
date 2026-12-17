import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateWithoutAuditEventsInput } from './csp-schedule-revision-update-without-audit-events.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutAuditEventsInput } from './csp-schedule-revision-create-without-audit-events.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionUpsertWithoutAuditEventsInput {

    @Field(() => CspScheduleRevisionUpdateWithoutAuditEventsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutAuditEventsInput)
    update!: CspScheduleRevisionUpdateWithoutAuditEventsInput;

    @Field(() => CspScheduleRevisionCreateWithoutAuditEventsInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutAuditEventsInput)
    create!: CspScheduleRevisionCreateWithoutAuditEventsInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
