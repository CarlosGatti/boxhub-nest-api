import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsAuditEventWhereInput } from './csp-operations-audit-event-where.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventOrderByWithRelationInput } from './csp-operations-audit-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspOperationsAuditEventCountAggregateInput } from './csp-operations-audit-event-count-aggregate.input';
import { CspOperationsAuditEventAvgAggregateInput } from './csp-operations-audit-event-avg-aggregate.input';
import { CspOperationsAuditEventSumAggregateInput } from './csp-operations-audit-event-sum-aggregate.input';
import { CspOperationsAuditEventMinAggregateInput } from './csp-operations-audit-event-min-aggregate.input';
import { CspOperationsAuditEventMaxAggregateInput } from './csp-operations-audit-event-max-aggregate.input';

@ArgsType()
export class CspOperationsAuditEventAggregateArgs {

    @Field(() => CspOperationsAuditEventWhereInput, {nullable:true})
    @Type(() => CspOperationsAuditEventWhereInput)
    where?: CspOperationsAuditEventWhereInput;

    @Field(() => [CspOperationsAuditEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspOperationsAuditEventOrderByWithRelationInput>;

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspOperationsAuditEventCountAggregateInput, {nullable:true})
    _count?: CspOperationsAuditEventCountAggregateInput;

    @Field(() => CspOperationsAuditEventAvgAggregateInput, {nullable:true})
    _avg?: CspOperationsAuditEventAvgAggregateInput;

    @Field(() => CspOperationsAuditEventSumAggregateInput, {nullable:true})
    _sum?: CspOperationsAuditEventSumAggregateInput;

    @Field(() => CspOperationsAuditEventMinAggregateInput, {nullable:true})
    _min?: CspOperationsAuditEventMinAggregateInput;

    @Field(() => CspOperationsAuditEventMaxAggregateInput, {nullable:true})
    _max?: CspOperationsAuditEventMaxAggregateInput;
}
