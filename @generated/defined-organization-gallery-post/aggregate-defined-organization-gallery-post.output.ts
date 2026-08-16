import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCountAggregate } from './defined-organization-gallery-post-count-aggregate.output';
import { DefinedOrganizationGalleryPostAvgAggregate } from './defined-organization-gallery-post-avg-aggregate.output';
import { DefinedOrganizationGalleryPostSumAggregate } from './defined-organization-gallery-post-sum-aggregate.output';
import { DefinedOrganizationGalleryPostMinAggregate } from './defined-organization-gallery-post-min-aggregate.output';
import { DefinedOrganizationGalleryPostMaxAggregate } from './defined-organization-gallery-post-max-aggregate.output';

@ObjectType()
export class AggregateDefinedOrganizationGalleryPost {

    @Field(() => DefinedOrganizationGalleryPostCountAggregate, {nullable:true})
    _count?: DefinedOrganizationGalleryPostCountAggregate;

    @Field(() => DefinedOrganizationGalleryPostAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationGalleryPostAvgAggregate;

    @Field(() => DefinedOrganizationGalleryPostSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationGalleryPostSumAggregate;

    @Field(() => DefinedOrganizationGalleryPostMinAggregate, {nullable:true})
    _min?: DefinedOrganizationGalleryPostMinAggregate;

    @Field(() => DefinedOrganizationGalleryPostMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationGalleryPostMaxAggregate;
}
