import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemWhereInput } from './defined-organization-instagram-item-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumSocialMediaTypeFilter } from '../prisma/enum-social-media-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationInstagramFeedRelationFilter } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-relation-filter.input';

@InputType()
export class DefinedOrganizationInstagramItemWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [DefinedOrganizationInstagramItemWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationInstagramItemWhereInput>;

    @Field(() => [DefinedOrganizationInstagramItemWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationInstagramItemWhereInput>;

    @Field(() => [DefinedOrganizationInstagramItemWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationInstagramItemWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    feedId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => EnumSocialMediaTypeFilter, {nullable:true})
    mediaType?: EnumSocialMediaTypeFilter;

    @Field(() => StringFilter, {nullable:true})
    mediaUrl?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    thumbnailUrl?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    permalink?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    caption?: StringNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    publishedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationInstagramFeedRelationFilter, {nullable:true})
    feed?: DefinedOrganizationInstagramFeedRelationFilter;
}
