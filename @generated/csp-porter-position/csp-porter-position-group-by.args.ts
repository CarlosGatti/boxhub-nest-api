import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';
import { Type } from 'class-transformer';
import { CspPorterPositionOrderByWithAggregationInput } from './csp-porter-position-order-by-with-aggregation.input';
import { CspPorterPositionScalarFieldEnum } from './csp-porter-position-scalar-field.enum';
import { CspPorterPositionScalarWhereWithAggregatesInput } from './csp-porter-position-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspPorterPositionCountAggregateInput } from './csp-porter-position-count-aggregate.input';
import { CspPorterPositionAvgAggregateInput } from './csp-porter-position-avg-aggregate.input';
import { CspPorterPositionSumAggregateInput } from './csp-porter-position-sum-aggregate.input';
import { CspPorterPositionMinAggregateInput } from './csp-porter-position-min-aggregate.input';
import { CspPorterPositionMaxAggregateInput } from './csp-porter-position-max-aggregate.input';

@ArgsType()
export class CspPorterPositionGroupByArgs {

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    @Type(() => CspPorterPositionWhereInput)
    where?: CspPorterPositionWhereInput;

    @Field(() => [CspPorterPositionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspPorterPositionOrderByWithAggregationInput>;

    @Field(() => [CspPorterPositionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspPorterPositionScalarFieldEnum>;

    @Field(() => CspPorterPositionScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspPorterPositionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspPorterPositionCountAggregateInput, {nullable:true})
    _count?: CspPorterPositionCountAggregateInput;

    @Field(() => CspPorterPositionAvgAggregateInput, {nullable:true})
    _avg?: CspPorterPositionAvgAggregateInput;

    @Field(() => CspPorterPositionSumAggregateInput, {nullable:true})
    _sum?: CspPorterPositionSumAggregateInput;

    @Field(() => CspPorterPositionMinAggregateInput, {nullable:true})
    _min?: CspPorterPositionMinAggregateInput;

    @Field(() => CspPorterPositionMaxAggregateInput, {nullable:true})
    _max?: CspPorterPositionMaxAggregateInput;
}
