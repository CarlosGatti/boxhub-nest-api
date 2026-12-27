import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestOrderByWithAggregationInput } from './csp-deescalation-request-order-by-with-aggregation.input';
import { CspDeescalationRequestScalarFieldEnum } from './csp-deescalation-request-scalar-field.enum';
import { CspDeescalationRequestScalarWhereWithAggregatesInput } from './csp-deescalation-request-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestCountAggregateInput } from './csp-deescalation-request-count-aggregate.input';
import { CspDeescalationRequestAvgAggregateInput } from './csp-deescalation-request-avg-aggregate.input';
import { CspDeescalationRequestSumAggregateInput } from './csp-deescalation-request-sum-aggregate.input';
import { CspDeescalationRequestMinAggregateInput } from './csp-deescalation-request-min-aggregate.input';
import { CspDeescalationRequestMaxAggregateInput } from './csp-deescalation-request-max-aggregate.input';

@ArgsType()
export class CspDeescalationRequestGroupByArgs {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;

    @Field(() => [CspDeescalationRequestOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspDeescalationRequestOrderByWithAggregationInput>;

    @Field(() => [CspDeescalationRequestScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspDeescalationRequestScalarFieldEnum>;

    @Field(() => CspDeescalationRequestScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspDeescalationRequestScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspDeescalationRequestCountAggregateInput, {nullable:true})
    _count?: CspDeescalationRequestCountAggregateInput;

    @Field(() => CspDeescalationRequestAvgAggregateInput, {nullable:true})
    _avg?: CspDeescalationRequestAvgAggregateInput;

    @Field(() => CspDeescalationRequestSumAggregateInput, {nullable:true})
    _sum?: CspDeescalationRequestSumAggregateInput;

    @Field(() => CspDeescalationRequestMinAggregateInput, {nullable:true})
    _min?: CspDeescalationRequestMinAggregateInput;

    @Field(() => CspDeescalationRequestMaxAggregateInput, {nullable:true})
    _max?: CspDeescalationRequestMaxAggregateInput;
}
