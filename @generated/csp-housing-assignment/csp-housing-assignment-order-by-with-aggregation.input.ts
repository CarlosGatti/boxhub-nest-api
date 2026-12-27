import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspHousingAssignmentCountOrderByAggregateInput } from './csp-housing-assignment-count-order-by-aggregate.input';
import { CspHousingAssignmentAvgOrderByAggregateInput } from './csp-housing-assignment-avg-order-by-aggregate.input';
import { CspHousingAssignmentMaxOrderByAggregateInput } from './csp-housing-assignment-max-order-by-aggregate.input';
import { CspHousingAssignmentMinOrderByAggregateInput } from './csp-housing-assignment-min-order-by-aggregate.input';
import { CspHousingAssignmentSumOrderByAggregateInput } from './csp-housing-assignment-sum-order-by-aggregate.input';

@InputType()
export class CspHousingAssignmentOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cellId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    startedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    endedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    verifiedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    verifiedByUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspHousingAssignmentCountOrderByAggregateInput, {nullable:true})
    _count?: CspHousingAssignmentCountOrderByAggregateInput;

    @Field(() => CspHousingAssignmentAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspHousingAssignmentAvgOrderByAggregateInput;

    @Field(() => CspHousingAssignmentMaxOrderByAggregateInput, {nullable:true})
    _max?: CspHousingAssignmentMaxOrderByAggregateInput;

    @Field(() => CspHousingAssignmentMinOrderByAggregateInput, {nullable:true})
    _min?: CspHousingAssignmentMinOrderByAggregateInput;

    @Field(() => CspHousingAssignmentSumOrderByAggregateInput, {nullable:true})
    _sum?: CspHousingAssignmentSumOrderByAggregateInput;
}
