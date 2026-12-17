import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventCreateInput } from './csp-schedule-audit-event-create.input';
import { CspScheduleAuditEventUpdateInput } from './csp-schedule-audit-event-update.input';

@ArgsType()
export class UpsertOneCspScheduleAuditEventArgs {

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAuditEventCreateInput, {nullable:false})
    @Type(() => CspScheduleAuditEventCreateInput)
    create!: CspScheduleAuditEventCreateInput;

    @Field(() => CspScheduleAuditEventUpdateInput, {nullable:false})
    @Type(() => CspScheduleAuditEventUpdateInput)
    update!: CspScheduleAuditEventUpdateInput;
}
