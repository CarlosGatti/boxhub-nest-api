import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationOrderByWithRelationInput } from '../defined-organization/defined-organization-order-by-with-relation.input';
import { DefinedOrganizationInstagramItemOrderByRelationAggregateInput } from '../defined-organization-instagram-item/defined-organization-instagram-item-order-by-relation-aggregate.input';

@InputType()
export class DefinedOrganizationInstagramFeedOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageEnabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageLimit?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    username?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    profileUrl?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationOrderByWithRelationInput, {nullable:true})
    organization?: DefinedOrganizationOrderByWithRelationInput;

    @Field(() => DefinedOrganizationInstagramItemOrderByRelationAggregateInput, {nullable:true})
    items?: DefinedOrganizationInstagramItemOrderByRelationAggregateInput;
}
