import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditFindingWhereInput } from './data-audit-finding-where.input';
import { Type } from 'class-transformer';
import { DataAuditFindingOrderByWithAggregationInput } from './data-audit-finding-order-by-with-aggregation.input';
import { DataAuditFindingScalarFieldEnum } from './data-audit-finding-scalar-field.enum';
import { DataAuditFindingScalarWhereWithAggregatesInput } from './data-audit-finding-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DataAuditFindingCountAggregateInput } from './data-audit-finding-count-aggregate.input';
import { DataAuditFindingAvgAggregateInput } from './data-audit-finding-avg-aggregate.input';
import { DataAuditFindingSumAggregateInput } from './data-audit-finding-sum-aggregate.input';
import { DataAuditFindingMinAggregateInput } from './data-audit-finding-min-aggregate.input';
import { DataAuditFindingMaxAggregateInput } from './data-audit-finding-max-aggregate.input';

@ArgsType()
export class DataAuditFindingGroupByArgs {

    @Field(() => DataAuditFindingWhereInput, {nullable:true})
    @Type(() => DataAuditFindingWhereInput)
    where?: DataAuditFindingWhereInput;

    @Field(() => [DataAuditFindingOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DataAuditFindingOrderByWithAggregationInput>;

    @Field(() => [DataAuditFindingScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DataAuditFindingScalarFieldEnum>;

    @Field(() => DataAuditFindingScalarWhereWithAggregatesInput, {nullable:true})
    having?: DataAuditFindingScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DataAuditFindingCountAggregateInput, {nullable:true})
    _count?: DataAuditFindingCountAggregateInput;

    @Field(() => DataAuditFindingAvgAggregateInput, {nullable:true})
    _avg?: DataAuditFindingAvgAggregateInput;

    @Field(() => DataAuditFindingSumAggregateInput, {nullable:true})
    _sum?: DataAuditFindingSumAggregateInput;

    @Field(() => DataAuditFindingMinAggregateInput, {nullable:true})
    _min?: DataAuditFindingMinAggregateInput;

    @Field(() => DataAuditFindingMaxAggregateInput, {nullable:true})
    _max?: DataAuditFindingMaxAggregateInput;
}
