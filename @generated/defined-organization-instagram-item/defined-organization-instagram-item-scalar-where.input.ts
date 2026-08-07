import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumSocialMediaTypeFilter } from '../prisma/enum-social-media-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedOrganizationInstagramItemScalarWhereInput {

    @Field(() => [DefinedOrganizationInstagramItemScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationInstagramItemScalarWhereInput>;

    @Field(() => [DefinedOrganizationInstagramItemScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationInstagramItemScalarWhereInput>;

    @Field(() => [DefinedOrganizationInstagramItemScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationInstagramItemScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
