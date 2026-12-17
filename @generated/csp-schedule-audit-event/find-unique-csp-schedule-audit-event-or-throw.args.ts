import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspScheduleAuditEventOrThrowArgs {

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;
}
