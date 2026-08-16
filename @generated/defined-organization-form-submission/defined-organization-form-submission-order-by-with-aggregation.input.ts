import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationFormSubmissionCountOrderByAggregateInput } from './defined-organization-form-submission-count-order-by-aggregate.input';
import { DefinedOrganizationFormSubmissionAvgOrderByAggregateInput } from './defined-organization-form-submission-avg-order-by-aggregate.input';
import { DefinedOrganizationFormSubmissionMaxOrderByAggregateInput } from './defined-organization-form-submission-max-order-by-aggregate.input';
import { DefinedOrganizationFormSubmissionMinOrderByAggregateInput } from './defined-organization-form-submission-min-order-by-aggregate.input';
import { DefinedOrganizationFormSubmissionSumOrderByAggregateInput } from './defined-organization-form-submission-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationFormSubmissionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    formKey?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    payload?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    source?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    ipHash?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    userAgent?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    notificationStatus?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationFormSubmissionCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationFormSubmissionCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationFormSubmissionAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationFormSubmissionMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationFormSubmissionMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationFormSubmissionSumOrderByAggregateInput;
}
