import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCountAggregate } from './defined-organization-instagram-feed-count-aggregate.output';
import { DefinedOrganizationInstagramFeedAvgAggregate } from './defined-organization-instagram-feed-avg-aggregate.output';
import { DefinedOrganizationInstagramFeedSumAggregate } from './defined-organization-instagram-feed-sum-aggregate.output';
import { DefinedOrganizationInstagramFeedMinAggregate } from './defined-organization-instagram-feed-min-aggregate.output';
import { DefinedOrganizationInstagramFeedMaxAggregate } from './defined-organization-instagram-feed-max-aggregate.output';

@ObjectType()
export class AggregateDefinedOrganizationInstagramFeed {

    @Field(() => DefinedOrganizationInstagramFeedCountAggregate, {nullable:true})
    _count?: DefinedOrganizationInstagramFeedCountAggregate;

    @Field(() => DefinedOrganizationInstagramFeedAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationInstagramFeedAvgAggregate;

    @Field(() => DefinedOrganizationInstagramFeedSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationInstagramFeedSumAggregate;

    @Field(() => DefinedOrganizationInstagramFeedMinAggregate, {nullable:true})
    _min?: DefinedOrganizationInstagramFeedMinAggregate;

    @Field(() => DefinedOrganizationInstagramFeedMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationInstagramFeedMaxAggregate;
}
