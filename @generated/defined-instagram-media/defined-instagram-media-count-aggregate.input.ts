import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedInstagramMediaCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    instagramIntegrationId?: true;

    @Field(() => Boolean, {nullable:true})
    instagramMediaId?: true;

    @Field(() => Boolean, {nullable:true})
    mediaType?: true;

    @Field(() => Boolean, {nullable:true})
    mediaUrl?: true;

    @Field(() => Boolean, {nullable:true})
    thumbnailUrl?: true;

    @Field(() => Boolean, {nullable:true})
    permalink?: true;

    @Field(() => Boolean, {nullable:true})
    caption?: true;

    @Field(() => Boolean, {nullable:true})
    instagramCreatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
