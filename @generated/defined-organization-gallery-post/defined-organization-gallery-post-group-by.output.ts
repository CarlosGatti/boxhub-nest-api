import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostStatus } from '../prisma/defined-organization-gallery-post-status.enum';
import { DefinedOrganizationGalleryPostCountAggregate } from './defined-organization-gallery-post-count-aggregate.output';
import { DefinedOrganizationGalleryPostAvgAggregate } from './defined-organization-gallery-post-avg-aggregate.output';
import { DefinedOrganizationGalleryPostSumAggregate } from './defined-organization-gallery-post-sum-aggregate.output';
import { DefinedOrganizationGalleryPostMinAggregate } from './defined-organization-gallery-post-min-aggregate.output';
import { DefinedOrganizationGalleryPostMaxAggregate } from './defined-organization-gallery-post-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationGalleryPostGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:true})
    caption?: string;

    @Field(() => Date, {nullable:true})
    eventDate?: Date | string;

    @Field(() => String, {nullable:true})
    venue?: string;

    @Field(() => String, {nullable:true})
    city?: string;

    @Field(() => String, {nullable:true})
    stateCode?: string;

    @Field(() => String, {nullable:true})
    stateName?: string;

    @Field(() => String, {nullable:true})
    locationLabel?: string;

    @Field(() => DefinedOrganizationGalleryPostStatus, {nullable:false})
    status!: keyof typeof DefinedOrganizationGalleryPostStatus;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => String, {nullable:true})
    coverMediaId?: string;

    @Field(() => Int, {nullable:false})
    sortOrder!: number;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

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
