import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditShareWhereInput } from './data-audit-share-where.input';
import { Type } from 'class-transformer';
import { DataAuditShareOrderByWithAggregationInput } from './data-audit-share-order-by-with-aggregation.input';
import { DataAuditShareScalarFieldEnum } from './data-audit-share-scalar-field.enum';
import { DataAuditShareScalarWhereWithAggregatesInput } from './data-audit-share-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DataAuditShareCountAggregateInput } from './data-audit-share-count-aggregate.input';
import { DataAuditShareAvgAggregateInput } from './data-audit-share-avg-aggregate.input';
import { DataAuditShareSumAggregateInput } from './data-audit-share-sum-aggregate.input';
import { DataAuditShareMinAggregateInput } from './data-audit-share-min-aggregate.input';
import { DataAuditShareMaxAggregateInput } from './data-audit-share-max-aggregate.input';

@ArgsType()
export class DataAuditShareGroupByArgs {

    @Field(() => DataAuditShareWhereInput, {nullable:true})
    @Type(() => DataAuditShareWhereInput)
    where?: DataAuditShareWhereInput;

    @Field(() => [DataAuditShareOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DataAuditShareOrderByWithAggregationInput>;

    @Field(() => [DataAuditShareScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DataAuditShareScalarFieldEnum>;

    @Field(() => DataAuditShareScalarWhereWithAggregatesInput, {nullable:true})
    having?: DataAuditShareScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DataAuditShareCountAggregateInput, {nullable:true})
    _count?: DataAuditShareCountAggregateInput;

    @Field(() => DataAuditShareAvgAggregateInput, {nullable:true})
    _avg?: DataAuditShareAvgAggregateInput;

    @Field(() => DataAuditShareSumAggregateInput, {nullable:true})
    _sum?: DataAuditShareSumAggregateInput;

    @Field(() => DataAuditShareMinAggregateInput, {nullable:true})
    _min?: DataAuditShareMinAggregateInput;

    @Field(() => DataAuditShareMaxAggregateInput, {nullable:true})
    _max?: DataAuditShareMaxAggregateInput;
}
