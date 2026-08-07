import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';

@InputType()
export class DefinedInstagramMediaUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    instagramIntegrationId!: string;

    @Field(() => String, {nullable:false})
    instagramMediaId!: string;

    @Field(() => SocialMediaType, {nullable:false})
    mediaType!: keyof typeof SocialMediaType;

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
