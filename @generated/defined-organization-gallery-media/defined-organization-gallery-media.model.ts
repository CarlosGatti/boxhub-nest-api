import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { DefinedOrganizationGalleryPost } from '../defined-organization-gallery-post/defined-organization-gallery-post.model';

@ObjectType()
export class DefinedOrganizationGalleryMedia {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    galleryPostId!: string;

    @Field(() => Int, {nullable:false,defaultValue:0})
    position!: number;

    @Field(() => String, {nullable:false,defaultValue:'image'})
    kind!: string;

    @Field(() => String, {nullable:true})
    alt!: string | null;

    @Field(() => Int, {nullable:true})
    width!: number | null;

    @Field(() => Int, {nullable:true})
    height!: number | null;

    @Field(() => Int, {nullable:true})
    bytes!: number | null;

    @Field(() => String, {nullable:false})
    mime!: string;

    @Field(() => String, {nullable:false})
    storageKey!: string;

    @Field(() => String, {nullable:false})
    url!: string;

    @Field(() => String, {nullable:false})
    thumbUrl!: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => DefinedOrganizationGalleryPost, {nullable:false})
    post?: DefinedOrganizationGalleryPost;

    @Field(() => DefinedOrganizationGalleryPost, {nullable:true})
    coverForPost?: DefinedOrganizationGalleryPost | null;
}
