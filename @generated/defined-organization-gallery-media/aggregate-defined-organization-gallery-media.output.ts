import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCountAggregate } from './defined-organization-gallery-media-count-aggregate.output';
import { DefinedOrganizationGalleryMediaAvgAggregate } from './defined-organization-gallery-media-avg-aggregate.output';
import { DefinedOrganizationGalleryMediaSumAggregate } from './defined-organization-gallery-media-sum-aggregate.output';
import { DefinedOrganizationGalleryMediaMinAggregate } from './defined-organization-gallery-media-min-aggregate.output';
import { DefinedOrganizationGalleryMediaMaxAggregate } from './defined-organization-gallery-media-max-aggregate.output';

@ObjectType()
export class AggregateDefinedOrganizationGalleryMedia {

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
