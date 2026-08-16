import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { EnumDefinedOrganizationGalleryPostStatusFilter } from '../prisma/enum-defined-organization-gallery-post-status-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { UserNullableRelationFilter } from '../user/user-nullable-relation-filter.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaNullableRelationFilter } from '../defined-organization-gallery-media/defined-organization-gallery-media-nullable-relation-filter.input';
import { DefinedOrganizationGalleryMediaListRelationFilter } from '../defined-organization-gallery-media/defined-organization-gallery-media-list-relation-filter.input';
import { DefinedOrganizationGalleryPostTagListRelationFilter } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-list-relation-filter.input';

@InputType()
export class DefinedOrganizationGalleryPostWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    coverMediaId?: string;

    @Field(() => [DefinedOrganizationGalleryPostWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryPostWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryPostWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryPostWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    title?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    caption?: StringNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    eventDate?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    venue?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    city?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    stateCode?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    stateName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    locationLabel?: StringNullableFilter;

    @Field(() => EnumDefinedOrganizationGalleryPostStatusFilter, {nullable:true})
    status?: EnumDefinedOrganizationGalleryPostStatusFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    publishedAt?: DateTimeNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    createdByUserId?: IntNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => UserNullableRelationFilter, {nullable:true})
    @Type(() => UserNullableRelationFilter)
    createdBy?: UserNullableRelationFilter;

    @Field(() => DefinedOrganizationGalleryMediaNullableRelationFilter, {nullable:true})
    coverMedia?: DefinedOrganizationGalleryMediaNullableRelationFilter;

    @Field(() => DefinedOrganizationGalleryMediaListRelationFilter, {nullable:true})
    media?: DefinedOrganizationGalleryMediaListRelationFilter;

    @Field(() => DefinedOrganizationGalleryPostTagListRelationFilter, {nullable:true})
    tags?: DefinedOrganizationGalleryPostTagListRelationFilter;
}
