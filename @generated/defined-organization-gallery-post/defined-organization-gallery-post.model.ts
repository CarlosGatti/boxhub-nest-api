import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostStatus } from '../prisma/defined-organization-gallery-post-status.enum';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { User } from '../user/user.model';
import { DefinedOrganizationGalleryMedia } from '../defined-organization-gallery-media/defined-organization-gallery-media.model';
import { DefinedOrganizationGalleryPostTag } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag.model';
import { DefinedOrganizationGalleryPostCount } from './defined-organization-gallery-post-count.output';

@ObjectType()
export class DefinedOrganizationGalleryPost {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:true})
    caption!: string | null;

    @Field(() => Date, {nullable:true})
    eventDate!: Date | null;

    @Field(() => String, {nullable:true})
    venue!: string | null;

    @Field(() => String, {nullable:true})
    city!: string | null;

    @Field(() => String, {nullable:true})
    stateCode!: string | null;

    @Field(() => String, {nullable:true})
    stateName!: string | null;

    @Field(() => String, {nullable:true})
    locationLabel!: string | null;

    @Field(() => DefinedOrganizationGalleryPostStatus, {nullable:false,defaultValue:'DRAFT'})
    status!: keyof typeof DefinedOrganizationGalleryPostStatus;

    @Field(() => Date, {nullable:true})
    publishedAt!: Date | null;

    @Field(() => String, {nullable:true})
    coverMediaId!: string | null;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => Int, {nullable:true})
    createdByUserId!: number | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => User, {nullable:true})
    createdBy?: User | null;

    @Field(() => DefinedOrganizationGalleryMedia, {nullable:true})
    coverMedia?: DefinedOrganizationGalleryMedia | null;

    @Field(() => [DefinedOrganizationGalleryMedia], {nullable:true})
    media?: Array<DefinedOrganizationGalleryMedia>;

    @Field(() => [DefinedOrganizationGalleryPostTag], {nullable:true})
    tags?: Array<DefinedOrganizationGalleryPostTag>;

    @Field(() => DefinedOrganizationGalleryPostCount, {nullable:false})
    _count?: DefinedOrganizationGalleryPostCount;
}
