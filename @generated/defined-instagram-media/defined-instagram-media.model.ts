import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';
import { DefinedInstagramIntegration } from '../defined-instagram-integration/defined-instagram-integration.model';

@ObjectType()
export class DefinedInstagramMedia {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    instagramIntegrationId!: string;

    @Field(() => String, {nullable:false})
    instagramMediaId!: string;

    @Field(() => SocialMediaType, {nullable:false})
    mediaType!: keyof typeof SocialMediaType;

    @Field(() => String, {nullable:true})
    mediaUrl!: string | null;

    @Field(() => String, {nullable:true})
    thumbnailUrl!: string | null;

    @Field(() => String, {nullable:true})
    permalink!: string | null;

    @Field(() => String, {nullable:true})
    caption!: string | null;

    @Field(() => Date, {nullable:true})
    instagramCreatedAt!: Date | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DefinedInstagramIntegration, {nullable:false})
    integration?: DefinedInstagramIntegration;
}
