import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationFormDefinitionCountOrderByAggregateInput } from './defined-organization-form-definition-count-order-by-aggregate.input';
import { DefinedOrganizationFormDefinitionAvgOrderByAggregateInput } from './defined-organization-form-definition-avg-order-by-aggregate.input';
import { DefinedOrganizationFormDefinitionMaxOrderByAggregateInput } from './defined-organization-form-definition-max-order-by-aggregate.input';
import { DefinedOrganizationFormDefinitionMinOrderByAggregateInput } from './defined-organization-form-definition-min-order-by-aggregate.input';
import { DefinedOrganizationFormDefinitionSumOrderByAggregateInput } from './defined-organization-form-definition-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationFormDefinitionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    key?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    schema?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    notificationEmail?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationFormDefinitionCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationFormDefinitionCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationFormDefinitionAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationFormDefinitionMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationFormDefinitionMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationFormDefinitionSumOrderByAggregateInput;
}
