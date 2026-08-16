import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { DefinedOrganizationGalleryPostTag } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag.model';
import { DefinedOrganizationGalleryTagCount } from './defined-organization-gallery-tag-count.output';

@ObjectType()
export class DefinedOrganizationGalleryTag {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => [DefinedOrganizationGalleryPostTag], {nullable:true})
    posts?: Array<DefinedOrganizationGalleryPostTag>;

    @Field(() => DefinedOrganizationGalleryTagCount, {nullable:false})
    _count?: DefinedOrganizationGalleryTagCount;
}
