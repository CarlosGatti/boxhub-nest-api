import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationMemberOrderByRelationAggregateInput } from '../defined-organization-member/defined-organization-member-order-by-relation-aggregate.input';
import { DefinedClientOrderByRelationAggregateInput } from '../defined-client/defined-client-order-by-relation-aggregate.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedOrderByWithRelationInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-order-by-with-relation.input';
import { DefinedOrganizationBlogPostOrderByRelationAggregateInput } from '../defined-organization-blog-post/defined-organization-blog-post-order-by-relation-aggregate.input';
import { DefinedOrganizationGalleryPostOrderByRelationAggregateInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-order-by-relation-aggregate.input';
import { DefinedOrganizationGalleryTagOrderByRelationAggregateInput } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-order-by-relation-aggregate.input';
import { DefinedOrganizationGalleryMediaOrderByRelationAggregateInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-order-by-relation-aggregate.input';
import { DefinedOrganizationFormDefinitionOrderByRelationAggregateInput } from '../defined-organization-form-definition/defined-organization-form-definition-order-by-relation-aggregate.input';
import { DefinedOrganizationFormSubmissionOrderByRelationAggregateInput } from '../defined-organization-form-submission/defined-organization-form-submission-order-by-relation-aggregate.input';

@InputType()
export class DefinedOrganizationOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    slug?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    legalName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    website?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    timezone?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationMemberOrderByRelationAggregateInput, {nullable:true})
    members?: DefinedOrganizationMemberOrderByRelationAggregateInput;

    @Field(() => DefinedClientOrderByRelationAggregateInput, {nullable:true})
    @Type(() => DefinedClientOrderByRelationAggregateInput)
    clients?: DefinedClientOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedOrderByWithRelationInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedOrderByWithRelationInput;

    @Field(() => DefinedOrganizationBlogPostOrderByRelationAggregateInput, {nullable:true})
    blogPosts?: DefinedOrganizationBlogPostOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostOrderByRelationAggregateInput, {nullable:true})
    galleryPosts?: DefinedOrganizationGalleryPostOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationGalleryTagOrderByRelationAggregateInput, {nullable:true})
    galleryTags?: DefinedOrganizationGalleryTagOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationGalleryMediaOrderByRelationAggregateInput, {nullable:true})
    galleryMedia?: DefinedOrganizationGalleryMediaOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionOrderByRelationAggregateInput, {nullable:true})
    formDefinitions?: DefinedOrganizationFormDefinitionOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionOrderByRelationAggregateInput, {nullable:true})
    formSubmissions?: DefinedOrganizationFormSubmissionOrderByRelationAggregateInput;
}
