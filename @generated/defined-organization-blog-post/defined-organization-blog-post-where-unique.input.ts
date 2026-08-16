import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostOrganizationIdSlugCompoundUniqueInput } from './defined-organization-blog-post-organization-id-slug-compound-unique.input';
import { DefinedOrganizationBlogPostWhereInput } from './defined-organization-blog-post-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumDefinedOrganizationBlogPostStatusFilter } from '../prisma/enum-defined-organization-blog-post-status-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableListFilter } from '../prisma/string-nullable-list-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { UserNullableRelationFilter } from '../user/user-nullable-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationBlogPostWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => DefinedOrganizationBlogPostOrganizationIdSlugCompoundUniqueInput, {nullable:true})
    organizationId_slug?: DefinedOrganizationBlogPostOrganizationIdSlugCompoundUniqueInput;

    @Field(() => [DefinedOrganizationBlogPostWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationBlogPostWhereInput>;

    @Field(() => [DefinedOrganizationBlogPostWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationBlogPostWhereInput>;

    @Field(() => [DefinedOrganizationBlogPostWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationBlogPostWhereInput>;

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

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => UserNullableRelationFilter, {nullable:true})
    @Type(() => UserNullableRelationFilter)
    createdBy?: UserNullableRelationFilter;
}
