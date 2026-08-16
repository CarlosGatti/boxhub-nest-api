import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { DefinedOrganizationGalleryTagCountOrderByAggregateInput } from './defined-organization-gallery-tag-count-order-by-aggregate.input';
import { DefinedOrganizationGalleryTagAvgOrderByAggregateInput } from './defined-organization-gallery-tag-avg-order-by-aggregate.input';
import { DefinedOrganizationGalleryTagMaxOrderByAggregateInput } from './defined-organization-gallery-tag-max-order-by-aggregate.input';
import { DefinedOrganizationGalleryTagMinOrderByAggregateInput } from './defined-organization-gallery-tag-min-order-by-aggregate.input';
import { DefinedOrganizationGalleryTagSumOrderByAggregateInput } from './defined-organization-gallery-tag-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationGalleryTagOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    slug?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationGalleryTagCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationGalleryTagCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationGalleryTagAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationGalleryTagMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationGalleryTagMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationGalleryTagSumOrderByAggregateInput;
}
