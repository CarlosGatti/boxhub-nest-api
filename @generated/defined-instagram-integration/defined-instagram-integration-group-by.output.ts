import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCountAggregate } from './defined-instagram-integration-count-aggregate.output';
import { DefinedInstagramIntegrationAvgAggregate } from './defined-instagram-integration-avg-aggregate.output';
import { DefinedInstagramIntegrationSumAggregate } from './defined-instagram-integration-sum-aggregate.output';
import { DefinedInstagramIntegrationMinAggregate } from './defined-instagram-integration-min-aggregate.output';
import { DefinedInstagramIntegrationMaxAggregate } from './defined-instagram-integration-max-aggregate.output';

@ObjectType()
export class DefinedInstagramIntegrationGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    instagramUserId!: string;

    @Field(() => String, {nullable:true})
    username?: string;

    @Field(() => String, {nullable:true})
    profileUrl?: string;

    @Field(() => String, {nullable:false})
    accessTokenEncrypted!: string;

    @Field(() => Date, {nullable:true})
    tokenExpiresAt?: Date | string;

    @Field(() => Boolean, {nullable:false})
    enabled!: boolean;

    @Field(() => Boolean, {nullable:false})
    homepageEnabled!: boolean;

    @Field(() => Int, {nullable:false})
    homepageLimit!: number;

    @Field(() => Date, {nullable:true})
    lastSyncAt?: Date | string;

    @Field(() => Date, {nullable:false})
    connectedAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Int, {nullable:true})
    connectedByUserId?: number;

    @Field(() => DefinedInstagramIntegrationCountAggregate, {nullable:true})
    _count?: DefinedInstagramIntegrationCountAggregate;

    @Field(() => DefinedInstagramIntegrationAvgAggregate, {nullable:true})
    _avg?: DefinedInstagramIntegrationAvgAggregate;

    @Field(() => DefinedInstagramIntegrationSumAggregate, {nullable:true})
    _sum?: DefinedInstagramIntegrationSumAggregate;

    @Field(() => DefinedInstagramIntegrationMinAggregate, {nullable:true})
    _min?: DefinedInstagramIntegrationMinAggregate;

    @Field(() => DefinedInstagramIntegrationMaxAggregate, {nullable:true})
    _max?: DefinedInstagramIntegrationMaxAggregate;
}
