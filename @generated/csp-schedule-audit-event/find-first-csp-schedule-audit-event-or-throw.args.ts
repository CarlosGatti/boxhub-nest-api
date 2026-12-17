import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAuditEventWhereInput } from './csp-schedule-audit-event-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventOrderByWithRelationInput } from './csp-schedule-audit-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAuditEventScalarFieldEnum } from './csp-schedule-audit-event-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleAuditEventOrThrowArgs {

    @Field(() => CspScheduleAuditEventWhereInput, {nullable:true})
    @Type(() => CspScheduleAuditEventWhereInput)
    where?: CspScheduleAuditEventWhereInput;

    @Field(() => [CspScheduleAuditEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleAuditEventOrderByWithRelationInput>;

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleAuditEventScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleAuditEventScalarFieldEnum>;
}
