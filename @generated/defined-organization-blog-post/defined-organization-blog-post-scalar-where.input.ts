import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumDefinedOrganizationBlogPostStatusFilter } from '../prisma/enum-defined-organization-blog-post-status-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableListFilter } from '../prisma/string-nullable-list-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedOrganizationBlogPostScalarWhereInput {

    @Field(() => [DefinedOrganizationBlogPostScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationBlogPostScalarWhereInput>;

    @Field(() => [DefinedOrganizationBlogPostScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationBlogPostScalarWhereInput>;

    @Field(() => [DefinedOrganizationBlogPostScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationBlogPostScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    slug?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    title?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    excerpt?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    body?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    coverImageUrl?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    authorName?: StringNullableFilter;

    @Field(() => EnumDefinedOrganizationBlogPostStatusFilter, {nullable:true})
    status?: EnumDefinedOrganizationBlogPostStatusFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    publishedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableListFilter, {nullable:true})
    tags?: StringNullableListFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    seoTitle?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    seoDescription?: StringNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    readingTimeMinutes?: IntNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    createdByUserId?: IntNullableFilter;
}
