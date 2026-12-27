import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingTierWhereInput } from './csp-housing-tier-where.input';
import { Type } from 'class-transformer';
import { CspHousingTierOrderByWithAggregationInput } from './csp-housing-tier-order-by-with-aggregation.input';
import { CspHousingTierScalarFieldEnum } from './csp-housing-tier-scalar-field.enum';
import { CspHousingTierScalarWhereWithAggregatesInput } from './csp-housing-tier-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspHousingTierCountAggregateInput } from './csp-housing-tier-count-aggregate.input';
import { CspHousingTierAvgAggregateInput } from './csp-housing-tier-avg-aggregate.input';
import { CspHousingTierSumAggregateInput } from './csp-housing-tier-sum-aggregate.input';
import { CspHousingTierMinAggregateInput } from './csp-housing-tier-min-aggregate.input';
import { CspHousingTierMaxAggregateInput } from './csp-housing-tier-max-aggregate.input';

@ArgsType()
export class CspHousingTierGroupByArgs {

    @Field(() => CspHousingTierWhereInput, {nullable:true})
    @Type(() => CspHousingTierWhereInput)
    where?: CspHousingTierWhereInput;

    @Field(() => [CspHousingTierOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspHousingTierOrderByWithAggregationInput>;

    @Field(() => [CspHousingTierScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspHousingTierScalarFieldEnum>;

    @Field(() => CspHousingTierScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspHousingTierScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspHousingTierCountAggregateInput, {nullable:true})
    _count?: CspHousingTierCountAggregateInput;

    @Field(() => CspHousingTierAvgAggregateInput, {nullable:true})
    _avg?: CspHousingTierAvgAggregateInput;

    @Field(() => CspHousingTierSumAggregateInput, {nullable:true})
    _sum?: CspHousingTierSumAggregateInput;

    @Field(() => CspHousingTierMinAggregateInput, {nullable:true})
    _min?: CspHousingTierMinAggregateInput;

    @Field(() => CspHousingTierMaxAggregateInput, {nullable:true})
    _max?: CspHousingTierMaxAggregateInput;
}
