import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { EnumSocialMediaTypeWithAggregatesFilter } from '../prisma/enum-social-media-type-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput {

    @Field(() => [DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    feedId?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    sortOrder?: IntWithAggregatesFilter;

    @Field(() => EnumSocialMediaTypeWithAggregatesFilter, {nullable:true})
    mediaType?: EnumSocialMediaTypeWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    mediaUrl?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    thumbnailUrl?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    permalink?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    caption?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    publishedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
