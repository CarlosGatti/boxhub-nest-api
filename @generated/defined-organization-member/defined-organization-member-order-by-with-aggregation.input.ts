import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { DefinedOrganizationMemberCountOrderByAggregateInput } from './defined-organization-member-count-order-by-aggregate.input';
import { DefinedOrganizationMemberAvgOrderByAggregateInput } from './defined-organization-member-avg-order-by-aggregate.input';
import { DefinedOrganizationMemberMaxOrderByAggregateInput } from './defined-organization-member-max-order-by-aggregate.input';
import { DefinedOrganizationMemberMinOrderByAggregateInput } from './defined-organization-member-min-order-by-aggregate.input';
import { DefinedOrganizationMemberSumOrderByAggregateInput } from './defined-organization-member-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationMemberOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    role?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationMemberCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationMemberCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationMemberAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationMemberAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationMemberMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationMemberMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationMemberMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationMemberMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationMemberSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationMemberSumOrderByAggregateInput;
}
