import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedInstagramMediaCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    instagramIntegrationId!: number;

    @Field(() => Int, {nullable:false})
    instagramMediaId!: number;

    @Field(() => Int, {nullable:false})
    mediaType!: number;

    @Field(() => Int, {nullable:false})
    mediaUrl!: number;

    @Field(() => Int, {nullable:false})
    thumbnailUrl!: number;

    @Field(() => Int, {nullable:false})
    permalink!: number;

    @Field(() => Int, {nullable:false})
    caption!: number;

    @Field(() => Int, {nullable:false})
    instagramCreatedAt!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
