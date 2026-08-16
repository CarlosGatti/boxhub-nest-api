import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { EnumDefinedOrganizationGalleryPostStatusFilter } from '../prisma/enum-defined-organization-gallery-post-status-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedOrganizationGalleryPostScalarWhereInput {

    @Field(() => [DefinedOrganizationGalleryPostScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryPostScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryPostScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryPostScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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

    @Field(() => StringNullableFilter, {nullable:true})
    coverMediaId?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    createdByUserId?: IntNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
