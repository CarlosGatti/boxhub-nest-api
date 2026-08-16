import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { DefinedOrganizationOrderByWithRelationInput } from '../defined-organization/defined-organization-order-by-with-relation.input';
import { DefinedOrganizationGalleryPostTagOrderByRelationAggregateInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-order-by-relation-aggregate.input';

@InputType()
export class DefinedOrganizationGalleryTagOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    slug?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationOrderByWithRelationInput, {nullable:true})
    organization?: DefinedOrganizationOrderByWithRelationInput;

    @Field(() => DefinedOrganizationGalleryPostTagOrderByRelationAggregateInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagOrderByRelationAggregateInput;
}
