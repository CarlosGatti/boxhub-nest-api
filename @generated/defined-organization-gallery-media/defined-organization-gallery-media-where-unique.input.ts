import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaGalleryPostIdPositionCompoundUniqueInput } from './defined-organization-gallery-media-gallery-post-id-position-compound-unique.input';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { DefinedOrganizationGalleryPostRelationFilter } from '../defined-organization-gallery-post/defined-organization-gallery-post-relation-filter.input';
import { DefinedOrganizationGalleryPostNullableRelationFilter } from '../defined-organization-gallery-post/defined-organization-gallery-post-nullable-relation-filter.input';

@InputType()
export class DefinedOrganizationGalleryMediaWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => DefinedOrganizationGalleryMediaGalleryPostIdPositionCompoundUniqueInput, {nullable:true})
    galleryPostId_position?: DefinedOrganizationGalleryMediaGalleryPostIdPositionCompoundUniqueInput;

    @Field(() => [DefinedOrganizationGalleryMediaWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryMediaWhereInput>;

    @Field(() => [DefinedOrganizationGalleryMediaWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryMediaWhereInput>;

    @Field(() => [DefinedOrganizationGalleryMediaWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryMediaWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    galleryPostId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    position?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    kind?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    alt?: StringNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    width?: IntNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    height?: IntNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    bytes?: IntNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    mime?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    storageKey?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    url?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    thumbUrl?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => DefinedOrganizationGalleryPostRelationFilter, {nullable:true})
    post?: DefinedOrganizationGalleryPostRelationFilter;

    @Field(() => DefinedOrganizationGalleryPostNullableRelationFilter, {nullable:true})
    coverForPost?: DefinedOrganizationGalleryPostNullableRelationFilter;
}
