import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';

@InputType()
export class DefinedOrganizationInstagramItemUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    feedId!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => SocialMediaType, {nullable:true})
    mediaType?: keyof typeof SocialMediaType;

    @Field(() => String, {nullable:false})
    mediaUrl!: string;

    @Field(() => String, {nullable:true})
    thumbnailUrl?: string;

    @Field(() => String, {nullable:true})
    permalink?: string;

    @Field(() => String, {nullable:true})
    caption?: string;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
