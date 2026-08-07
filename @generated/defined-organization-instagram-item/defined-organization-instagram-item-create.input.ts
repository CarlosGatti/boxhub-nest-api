import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';
import { DefinedOrganizationInstagramFeedCreateNestedOneWithoutItemsInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-create-nested-one-without-items.input';

@InputType()
export class DefinedOrganizationInstagramItemCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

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

    @Field(() => DefinedOrganizationInstagramFeedCreateNestedOneWithoutItemsInput, {nullable:false})
    feed!: DefinedOrganizationInstagramFeedCreateNestedOneWithoutItemsInput;
}
