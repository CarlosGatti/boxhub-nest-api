import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';
import { DefinedOrganizationInstagramFeed } from '../defined-organization-instagram-feed/defined-organization-instagram-feed.model';

@ObjectType()
export class DefinedOrganizationInstagramItem {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    feedId!: string;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => SocialMediaType, {nullable:false,defaultValue:'IMAGE'})
    mediaType!: keyof typeof SocialMediaType;

    @Field(() => String, {nullable:false})
    mediaUrl!: string;

    @Field(() => String, {nullable:true})
    thumbnailUrl!: string | null;

    @Field(() => String, {nullable:true})
    permalink!: string | null;

    @Field(() => String, {nullable:true})
    caption!: string | null;

    @Field(() => Date, {nullable:true})
    publishedAt!: Date | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DefinedOrganizationInstagramFeed, {nullable:false})
    feed?: DefinedOrganizationInstagramFeed;
}
