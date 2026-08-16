import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCountAggregate } from './defined-organization-gallery-tag-count-aggregate.output';
import { DefinedOrganizationGalleryTagAvgAggregate } from './defined-organization-gallery-tag-avg-aggregate.output';
import { DefinedOrganizationGalleryTagSumAggregate } from './defined-organization-gallery-tag-sum-aggregate.output';
import { DefinedOrganizationGalleryTagMinAggregate } from './defined-organization-gallery-tag-min-aggregate.output';
import { DefinedOrganizationGalleryTagMaxAggregate } from './defined-organization-gallery-tag-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationGalleryTagGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => DefinedOrganizationGalleryTagCountAggregate, {nullable:true})
    _count?: DefinedOrganizationGalleryTagCountAggregate;

    @Field(() => DefinedOrganizationGalleryTagAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationGalleryTagAvgAggregate;

    @Field(() => DefinedOrganizationGalleryTagSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationGalleryTagSumAggregate;

    @Field(() => DefinedOrganizationGalleryTagMinAggregate, {nullable:true})
    _min?: DefinedOrganizationGalleryTagMinAggregate;

    @Field(() => DefinedOrganizationGalleryTagMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationGalleryTagMaxAggregate;
}
