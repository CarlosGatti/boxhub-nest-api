import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';

@ObjectType()
export class DefinedInstagramMediaMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    instagramIntegrationId?: string;

    @Field(() => String, {nullable:true})
    instagramMediaId?: string;

    @Field(() => SocialMediaType, {nullable:true})
    mediaType?: keyof typeof SocialMediaType;

    @Field(() => String, {nullable:true})
    mediaUrl?: string;

    @Field(() => String, {nullable:true})
    thumbnailUrl?: string;

    @Field(() => String, {nullable:true})
    permalink?: string;

    @Field(() => String, {nullable:true})
    caption?: string;

    @Field(() => Date, {nullable:true})
    instagramCreatedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
