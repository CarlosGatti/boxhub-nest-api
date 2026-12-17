import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventUpdateInput } from './csp-schedule-audit-event-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleAuditEventArgs {

    @Field(() => CspScheduleAuditEventUpdateInput, {nullable:false})
    @Type(() => CspScheduleAuditEventUpdateInput)
    data!: CspScheduleAuditEventUpdateInput;

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;
}
