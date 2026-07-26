import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunOrderByWithRelationInput } from './data-audit-run-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditRunCountAggregateInput } from './data-audit-run-count-aggregate.input';
import { DataAuditRunAvgAggregateInput } from './data-audit-run-avg-aggregate.input';
import { DataAuditRunSumAggregateInput } from './data-audit-run-sum-aggregate.input';
import { DataAuditRunMinAggregateInput } from './data-audit-run-min-aggregate.input';
import { DataAuditRunMaxAggregateInput } from './data-audit-run-max-aggregate.input';

@ArgsType()
export class DataAuditRunAggregateArgs {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => [DataAuditRunOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DataAuditRunOrderByWithRelationInput>;

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DataAuditRunCountAggregateInput, {nullable:true})
    _count?: DataAuditRunCountAggregateInput;

    @Field(() => DataAuditRunAvgAggregateInput, {nullable:true})
    _avg?: DataAuditRunAvgAggregateInput;

    @Field(() => DataAuditRunSumAggregateInput, {nullable:true})
    _sum?: DataAuditRunSumAggregateInput;

    @Field(() => DataAuditRunMinAggregateInput, {nullable:true})
    _min?: DataAuditRunMinAggregateInput;

    @Field(() => DataAuditRunMaxAggregateInput, {nullable:true})
    _max?: DataAuditRunMaxAggregateInput;
}
