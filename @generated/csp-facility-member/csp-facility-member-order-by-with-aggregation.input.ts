import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspFacilityMemberCountOrderByAggregateInput } from './csp-facility-member-count-order-by-aggregate.input';
import { CspFacilityMemberAvgOrderByAggregateInput } from './csp-facility-member-avg-order-by-aggregate.input';
import { CspFacilityMemberMaxOrderByAggregateInput } from './csp-facility-member-max-order-by-aggregate.input';
import { CspFacilityMemberMinOrderByAggregateInput } from './csp-facility-member-min-order-by-aggregate.input';
import { CspFacilityMemberSumOrderByAggregateInput } from './csp-facility-member-sum-order-by-aggregate.input';

@InputType()
export class CspFacilityMemberOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    role?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspFacilityMemberCountOrderByAggregateInput, {nullable:true})
    _count?: CspFacilityMemberCountOrderByAggregateInput;

    @Field(() => CspFacilityMemberAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspFacilityMemberAvgOrderByAggregateInput;

    @Field(() => CspFacilityMemberMaxOrderByAggregateInput, {nullable:true})
    _max?: CspFacilityMemberMaxOrderByAggregateInput;

    @Field(() => CspFacilityMemberMinOrderByAggregateInput, {nullable:true})
    _min?: CspFacilityMemberMinOrderByAggregateInput;

    @Field(() => CspFacilityMemberSumOrderByAggregateInput, {nullable:true})
    _sum?: CspFacilityMemberSumOrderByAggregateInput;
}
