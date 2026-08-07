import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedInstagramIntegrationCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    organizationId?: true;

    @Field(() => Boolean, {nullable:true})
    instagramUserId?: true;

    @Field(() => Boolean, {nullable:true})
    username?: true;

    @Field(() => Boolean, {nullable:true})
    profileUrl?: true;

    @Field(() => Boolean, {nullable:true})
    accessTokenEncrypted?: true;

    @Field(() => Boolean, {nullable:true})
    tokenExpiresAt?: true;

    @Field(() => Boolean, {nullable:true})
    enabled?: true;

    @Field(() => Boolean, {nullable:true})
    homepageEnabled?: true;

    @Field(() => Boolean, {nullable:true})
    homepageLimit?: true;

    @Field(() => Boolean, {nullable:true})
    lastSyncAt?: true;

    @Field(() => Boolean, {nullable:true})
    connectedAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    connectedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
