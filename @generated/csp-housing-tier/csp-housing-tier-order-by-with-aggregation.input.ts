import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspHousingTierCountOrderByAggregateInput } from './csp-housing-tier-count-order-by-aggregate.input';
import { CspHousingTierAvgOrderByAggregateInput } from './csp-housing-tier-avg-order-by-aggregate.input';
import { CspHousingTierMaxOrderByAggregateInput } from './csp-housing-tier-max-order-by-aggregate.input';
import { CspHousingTierMinOrderByAggregateInput } from './csp-housing-tier-min-order-by-aggregate.input';
import { CspHousingTierSumOrderByAggregateInput } from './csp-housing-tier-sum-order-by-aggregate.input';

@InputType()
export class CspHousingTierOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    dayroomId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tierKind?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspHousingTierCountOrderByAggregateInput, {nullable:true})
    _count?: CspHousingTierCountOrderByAggregateInput;

    @Field(() => CspHousingTierAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspHousingTierAvgOrderByAggregateInput;

    @Field(() => CspHousingTierMaxOrderByAggregateInput, {nullable:true})
    _max?: CspHousingTierMaxOrderByAggregateInput;

    @Field(() => CspHousingTierMinOrderByAggregateInput, {nullable:true})
    _min?: CspHousingTierMinOrderByAggregateInput;

    @Field(() => CspHousingTierSumOrderByAggregateInput, {nullable:true})
    _sum?: CspHousingTierSumOrderByAggregateInput;
}
