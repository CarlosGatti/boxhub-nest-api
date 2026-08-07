import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedInstagramIntegrationMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => String, {nullable:true})
    instagramUserId?: string;

    @Field(() => String, {nullable:true})
    username?: string;

    @Field(() => String, {nullable:true})
    profileUrl?: string;

    @Field(() => String, {nullable:true})
    accessTokenEncrypted?: string;

    @Field(() => Date, {nullable:true})
    tokenExpiresAt?: Date | string;

    @Field(() => Boolean, {nullable:true})
    enabled?: boolean;

    @Field(() => Boolean, {nullable:true})
    homepageEnabled?: boolean;

    @Field(() => Int, {nullable:true})
    homepageLimit?: number;

    @Field(() => Date, {nullable:true})
    lastSyncAt?: Date | string;

    @Field(() => Date, {nullable:true})
    connectedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    connectedByUserId?: number;
}
