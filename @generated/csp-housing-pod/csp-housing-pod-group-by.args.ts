import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';
import { Type } from 'class-transformer';
import { CspHousingPodOrderByWithAggregationInput } from './csp-housing-pod-order-by-with-aggregation.input';
import { CspHousingPodScalarFieldEnum } from './csp-housing-pod-scalar-field.enum';
import { CspHousingPodScalarWhereWithAggregatesInput } from './csp-housing-pod-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspHousingPodCountAggregateInput } from './csp-housing-pod-count-aggregate.input';
import { CspHousingPodAvgAggregateInput } from './csp-housing-pod-avg-aggregate.input';
import { CspHousingPodSumAggregateInput } from './csp-housing-pod-sum-aggregate.input';
import { CspHousingPodMinAggregateInput } from './csp-housing-pod-min-aggregate.input';
import { CspHousingPodMaxAggregateInput } from './csp-housing-pod-max-aggregate.input';

@ArgsType()
export class CspHousingPodGroupByArgs {

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    @Type(() => CspHousingPodWhereInput)
    where?: CspHousingPodWhereInput;

    @Field(() => [CspHousingPodOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspHousingPodOrderByWithAggregationInput>;

    @Field(() => [CspHousingPodScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspHousingPodScalarFieldEnum>;

    @Field(() => CspHousingPodScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspHousingPodScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspHousingPodCountAggregateInput, {nullable:true})
    _count?: CspHousingPodCountAggregateInput;

    @Field(() => CspHousingPodAvgAggregateInput, {nullable:true})
    _avg?: CspHousingPodAvgAggregateInput;

    @Field(() => CspHousingPodSumAggregateInput, {nullable:true})
    _sum?: CspHousingPodSumAggregateInput;

    @Field(() => CspHousingPodMinAggregateInput, {nullable:true})
    _min?: CspHousingPodMinAggregateInput;

    @Field(() => CspHousingPodMaxAggregateInput, {nullable:true})
    _max?: CspHousingPodMaxAggregateInput;
}
