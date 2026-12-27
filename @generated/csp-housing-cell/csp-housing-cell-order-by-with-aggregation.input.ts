import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspHousingCellCountOrderByAggregateInput } from './csp-housing-cell-count-order-by-aggregate.input';
import { CspHousingCellAvgOrderByAggregateInput } from './csp-housing-cell-avg-order-by-aggregate.input';
import { CspHousingCellMaxOrderByAggregateInput } from './csp-housing-cell-max-order-by-aggregate.input';
import { CspHousingCellMinOrderByAggregateInput } from './csp-housing-cell-min-order-by-aggregate.input';
import { CspHousingCellSumOrderByAggregateInput } from './csp-housing-cell-sum-order-by-aggregate.input';

@InputType()
export class CspHousingCellOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tierId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    capacity?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspHousingCellCountOrderByAggregateInput, {nullable:true})
    _count?: CspHousingCellCountOrderByAggregateInput;

    @Field(() => CspHousingCellAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspHousingCellAvgOrderByAggregateInput;

    @Field(() => CspHousingCellMaxOrderByAggregateInput, {nullable:true})
    _max?: CspHousingCellMaxOrderByAggregateInput;

    @Field(() => CspHousingCellMinOrderByAggregateInput, {nullable:true})
    _min?: CspHousingCellMinOrderByAggregateInput;

    @Field(() => CspHousingCellSumOrderByAggregateInput, {nullable:true})
    _sum?: CspHousingCellSumOrderByAggregateInput;
}
