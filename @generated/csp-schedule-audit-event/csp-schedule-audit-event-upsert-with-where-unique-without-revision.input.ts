import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventUpdateWithoutRevisionInput } from './csp-schedule-audit-event-update-without-revision.input';
import { CspScheduleAuditEventCreateWithoutRevisionInput } from './csp-schedule-audit-event-create-without-revision.input';

@InputType()
export class CspScheduleAuditEventUpsertWithWhereUniqueWithoutRevisionInput {

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAuditEventUpdateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleAuditEventUpdateWithoutRevisionInput)
    update!: CspScheduleAuditEventUpdateWithoutRevisionInput;

    @Field(() => CspScheduleAuditEventCreateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleAuditEventCreateWithoutRevisionInput)
    create!: CspScheduleAuditEventCreateWithoutRevisionInput;
}
