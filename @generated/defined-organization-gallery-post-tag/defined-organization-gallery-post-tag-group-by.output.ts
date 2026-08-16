import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCountAggregate } from './defined-organization-gallery-post-tag-count-aggregate.output';
import { DefinedOrganizationGalleryPostTagMinAggregate } from './defined-organization-gallery-post-tag-min-aggregate.output';
import { DefinedOrganizationGalleryPostTagMaxAggregate } from './defined-organization-gallery-post-tag-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationGalleryPostTagGroupBy {

    @Field(() => String, {nullable:false})
    galleryPostId!: string;

    @Field(() => String, {nullable:false})
    galleryTagId!: string;

    @Field(() => DefinedOrganizationGalleryPostTagCountAggregate, {nullable:true})
    _count?: DefinedOrganizationGalleryPostTagCountAggregate;

    @Field(() => DefinedOrganizationGalleryPostTagMinAggregate, {nullable:true})
    _min?: DefinedOrganizationGalleryPostTagMinAggregate;

    @Field(() => DefinedOrganizationGalleryPostTagMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationGalleryPostTagMaxAggregate;
}
