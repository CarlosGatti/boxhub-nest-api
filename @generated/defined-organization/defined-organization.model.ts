import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { DefinedOrganizationMember } from '../defined-organization-member/defined-organization-member.model';
import { DefinedClient } from '../defined-client/defined-client.model';
import { DefinedOrganizationInstagramFeed } from '../defined-organization-instagram-feed/defined-organization-instagram-feed.model';
import { DefinedOrganizationBlogPost } from '../defined-organization-blog-post/defined-organization-blog-post.model';
import { DefinedOrganizationGalleryPost } from '../defined-organization-gallery-post/defined-organization-gallery-post.model';
import { DefinedOrganizationGalleryTag } from '../defined-organization-gallery-tag/defined-organization-gallery-tag.model';
import { DefinedOrganizationGalleryMedia } from '../defined-organization-gallery-media/defined-organization-gallery-media.model';
import { DefinedOrganizationFormDefinition } from '../defined-organization-form-definition/defined-organization-form-definition.model';
import { DefinedOrganizationFormSubmission } from '../defined-organization-form-submission/defined-organization-form-submission.model';
import { DefinedOrganizationCount } from './defined-organization-count.output';

@ObjectType()
export class DefinedOrganization {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:true})
    legalName!: string | null;

    @Field(() => String, {nullable:true})
    website!: string | null;

    @Field(() => String, {nullable:true})
    timezone!: string | null;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => [DefinedOrganizationMember], {nullable:true})
    members?: Array<DefinedOrganizationMember>;

    @Field(() => [DefinedClient], {nullable:true})
    clients?: Array<DefinedClient>;

    @Field(() => DefinedOrganizationInstagramFeed, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeed | null;

    @Field(() => [DefinedOrganizationBlogPost], {nullable:true})
    blogPosts?: Array<DefinedOrganizationBlogPost>;

    @Field(() => [DefinedOrganizationGalleryPost], {nullable:true})
    galleryPosts?: Array<DefinedOrganizationGalleryPost>;

    @Field(() => [DefinedOrganizationGalleryTag], {nullable:true})
    galleryTags?: Array<DefinedOrganizationGalleryTag>;

    @Field(() => [DefinedOrganizationGalleryMedia], {nullable:true})
    galleryMedia?: Array<DefinedOrganizationGalleryMedia>;

    @Field(() => [DefinedOrganizationFormDefinition], {nullable:true})
    formDefinitions?: Array<DefinedOrganizationFormDefinition>;

    @Field(() => [DefinedOrganizationFormSubmission], {nullable:true})
    formSubmissions?: Array<DefinedOrganizationFormSubmission>;

    @Field(() => DefinedOrganizationCount, {nullable:false})
    _count?: DefinedOrganizationCount;
}
