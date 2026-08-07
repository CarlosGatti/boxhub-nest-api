import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedInstagramIntegrationCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Int, {nullable:false})
    instagramUserId!: number;

    @Field(() => Int, {nullable:false})
    username!: number;

    @Field(() => Int, {nullable:false})
    profileUrl!: number;

    @Field(() => Int, {nullable:false})
    accessTokenEncrypted!: number;

    @Field(() => Int, {nullable:false})
    tokenExpiresAt!: number;

    @Field(() => Int, {nullable:false})
    enabled!: number;

    @Field(() => Int, {nullable:false})
    homepageEnabled!: number;

    @Field(() => Int, {nullable:false})
    homepageLimit!: number;

    @Field(() => Int, {nullable:false})
    lastSyncAt!: number;

    @Field(() => Int, {nullable:false})
    connectedAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    connectedByUserId!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
