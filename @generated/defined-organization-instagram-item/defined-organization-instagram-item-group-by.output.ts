import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';
import { DefinedOrganizationInstagramItemCountAggregate } from './defined-organization-instagram-item-count-aggregate.output';
import { DefinedOrganizationInstagramItemAvgAggregate } from './defined-organization-instagram-item-avg-aggregate.output';
import { DefinedOrganizationInstagramItemSumAggregate } from './defined-organization-instagram-item-sum-aggregate.output';
import { DefinedOrganizationInstagramItemMinAggregate } from './defined-organization-instagram-item-min-aggregate.output';
import { DefinedOrganizationInstagramItemMaxAggregate } from './defined-organization-instagram-item-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationInstagramItemGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    feedId!: string;

    @Field(() => Int, {nullable:false})
    sortOrder!: number;

    @Field(() => SocialMediaType, {nullable:false})
    mediaType!: keyof typeof SocialMediaType;

    @Field(() => String, {nullable:false})
    mediaUrl!: string;

    @Field(() => String, {nullable:true})
    thumbnailUrl?: string;

    @Field(() => String, {nullable:true})
    permalink?: string;

    @Field(() => String, {nullable:true})
    caption?: string;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DefinedOrganizationInstagramItemCountAggregate, {nullable:true})
    _count?: DefinedOrganizationInstagramItemCountAggregate;

    @Field(() => DefinedOrganizationInstagramItemAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationInstagramItemAvgAggregate;

    @Field(() => DefinedOrganizationInstagramItemSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationInstagramItemSumAggregate;

    @Field(() => DefinedOrganizationInstagramItemMinAggregate, {nullable:true})
    _min?: DefinedOrganizationInstagramItemMinAggregate;

    @Field(() => DefinedOrganizationInstagramItemMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationInstagramItemMaxAggregate;
}
