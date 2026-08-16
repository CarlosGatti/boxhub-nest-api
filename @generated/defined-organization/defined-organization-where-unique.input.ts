import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationMemberListRelationFilter } from '../defined-organization-member/defined-organization-member-list-relation-filter.input';
import { DefinedClientListRelationFilter } from '../defined-client/defined-client-list-relation-filter.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedNullableRelationFilter } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-nullable-relation-filter.input';
import { DefinedOrganizationBlogPostListRelationFilter } from '../defined-organization-blog-post/defined-organization-blog-post-list-relation-filter.input';
import { DefinedOrganizationGalleryPostListRelationFilter } from '../defined-organization-gallery-post/defined-organization-gallery-post-list-relation-filter.input';
import { DefinedOrganizationGalleryTagListRelationFilter } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-list-relation-filter.input';
import { DefinedOrganizationGalleryMediaListRelationFilter } from '../defined-organization-gallery-media/defined-organization-gallery-media-list-relation-filter.input';
import { DefinedOrganizationFormDefinitionListRelationFilter } from '../defined-organization-form-definition/defined-organization-form-definition-list-relation-filter.input';
import { DefinedOrganizationFormSubmissionListRelationFilter } from '../defined-organization-form-submission/defined-organization-form-submission-list-relation-filter.input';

@InputType()
export class DefinedOrganizationWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    slug?: string;

    @Field(() => [DefinedOrganizationWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationWhereInput>;

    @Field(() => [DefinedOrganizationWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationWhereInput>;

    @Field(() => [DefinedOrganizationWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    legalName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    website?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    timezone?: StringNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationMemberListRelationFilter, {nullable:true})
    members?: DefinedOrganizationMemberListRelationFilter;

    @Field(() => DefinedClientListRelationFilter, {nullable:true})
    @Type(() => DefinedClientListRelationFilter)
    clients?: DefinedClientListRelationFilter;

    @Field(() => DefinedOrganizationInstagramFeedNullableRelationFilter, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedNullableRelationFilter;

    @Field(() => DefinedOrganizationBlogPostListRelationFilter, {nullable:true})
    blogPosts?: DefinedOrganizationBlogPostListRelationFilter;

    @Field(() => DefinedOrganizationGalleryPostListRelationFilter, {nullable:true})
    galleryPosts?: DefinedOrganizationGalleryPostListRelationFilter;

    @Field(() => DefinedOrganizationGalleryTagListRelationFilter, {nullable:true})
    galleryTags?: DefinedOrganizationGalleryTagListRelationFilter;

    @Field(() => DefinedOrganizationGalleryMediaListRelationFilter, {nullable:true})
    galleryMedia?: DefinedOrganizationGalleryMediaListRelationFilter;

    @Field(() => DefinedOrganizationFormDefinitionListRelationFilter, {nullable:true})
    formDefinitions?: DefinedOrganizationFormDefinitionListRelationFilter;

    @Field(() => DefinedOrganizationFormSubmissionListRelationFilter, {nullable:true})
    formSubmissions?: DefinedOrganizationFormSubmissionListRelationFilter;
}
