import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspHousingPodCountOrderByAggregateInput } from './csp-housing-pod-count-order-by-aggregate.input';
import { CspHousingPodAvgOrderByAggregateInput } from './csp-housing-pod-avg-order-by-aggregate.input';
import { CspHousingPodMaxOrderByAggregateInput } from './csp-housing-pod-max-order-by-aggregate.input';
import { CspHousingPodMinOrderByAggregateInput } from './csp-housing-pod-min-order-by-aggregate.input';
import { CspHousingPodSumOrderByAggregateInput } from './csp-housing-pod-sum-order-by-aggregate.input';

@InputType()
export class CspHousingPodOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspHousingPodCountOrderByAggregateInput, {nullable:true})
    _count?: CspHousingPodCountOrderByAggregateInput;

    @Field(() => CspHousingPodAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspHousingPodAvgOrderByAggregateInput;

    @Field(() => CspHousingPodMaxOrderByAggregateInput, {nullable:true})
    _max?: CspHousingPodMaxOrderByAggregateInput;

    @Field(() => CspHousingPodMinOrderByAggregateInput, {nullable:true})
    _min?: CspHousingPodMinOrderByAggregateInput;

    @Field(() => CspHousingPodSumOrderByAggregateInput, {nullable:true})
    _sum?: CspHousingPodSumOrderByAggregateInput;
}
