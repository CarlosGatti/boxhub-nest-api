import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCountAggregate } from './defined-organization-gallery-media-count-aggregate.output';
import { DefinedOrganizationGalleryMediaAvgAggregate } from './defined-organization-gallery-media-avg-aggregate.output';
import { DefinedOrganizationGalleryMediaSumAggregate } from './defined-organization-gallery-media-sum-aggregate.output';
import { DefinedOrganizationGalleryMediaMinAggregate } from './defined-organization-gallery-media-min-aggregate.output';
import { DefinedOrganizationGalleryMediaMaxAggregate } from './defined-organization-gallery-media-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationGalleryMediaGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    galleryPostId!: string;

    @Field(() => Int, {nullable:false})
    position!: number;

    @Field(() => String, {nullable:false})
    kind!: string;

    @Field(() => String, {nullable:true})
    alt?: string;

    @Field(() => Int, {nullable:true})
    width?: number;

    @Field(() => Int, {nullable:true})
    height?: number;

    @Field(() => Int, {nullable:true})
    bytes?: number;

    @Field(() => String, {nullable:false})
    mime!: string;

    @Field(() => String, {nullable:false})
    storageKey!: string;

    @Field(() => String, {nullable:false})
    url!: string;

    @Field(() => String, {nullable:false})
    thumbUrl!: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => DefinedOrganizationGalleryMediaCountAggregate, {nullable:true})
    _count?: DefinedOrganizationGalleryMediaCountAggregate;

    @Field(() => DefinedOrganizationGalleryMediaAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationGalleryMediaAvgAggregate;

    @Field(() => DefinedOrganizationGalleryMediaSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationGalleryMediaSumAggregate;

    @Field(() => DefinedOrganizationGalleryMediaMinAggregate, {nullable:true})
    _min?: DefinedOrganizationGalleryMediaMinAggregate;

    @Field(() => DefinedOrganizationGalleryMediaMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationGalleryMediaMaxAggregate;
}
