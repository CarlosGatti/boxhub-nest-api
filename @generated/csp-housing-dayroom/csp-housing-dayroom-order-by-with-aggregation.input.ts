import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspHousingDayroomCountOrderByAggregateInput } from './csp-housing-dayroom-count-order-by-aggregate.input';
import { CspHousingDayroomAvgOrderByAggregateInput } from './csp-housing-dayroom-avg-order-by-aggregate.input';
import { CspHousingDayroomMaxOrderByAggregateInput } from './csp-housing-dayroom-max-order-by-aggregate.input';
import { CspHousingDayroomMinOrderByAggregateInput } from './csp-housing-dayroom-min-order-by-aggregate.input';
import { CspHousingDayroomSumOrderByAggregateInput } from './csp-housing-dayroom-sum-order-by-aggregate.input';

@InputType()
export class CspHousingDayroomOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    podId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspHousingDayroomCountOrderByAggregateInput, {nullable:true})
    _count?: CspHousingDayroomCountOrderByAggregateInput;

    @Field(() => CspHousingDayroomAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspHousingDayroomAvgOrderByAggregateInput;

    @Field(() => CspHousingDayroomMaxOrderByAggregateInput, {nullable:true})
    _max?: CspHousingDayroomMaxOrderByAggregateInput;

    @Field(() => CspHousingDayroomMinOrderByAggregateInput, {nullable:true})
    _min?: CspHousingDayroomMinOrderByAggregateInput;

    @Field(() => CspHousingDayroomSumOrderByAggregateInput, {nullable:true})
    _sum?: CspHousingDayroomSumOrderByAggregateInput;
}
