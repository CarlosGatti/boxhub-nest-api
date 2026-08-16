import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagGalleryPostIdGalleryTagIdCompoundUniqueInput } from './defined-organization-gallery-post-tag-gallery-post-id-gallery-tag-id-compound-unique.input';
import { DefinedOrganizationGalleryPostTagWhereInput } from './defined-organization-gallery-post-tag-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DefinedOrganizationGalleryPostRelationFilter } from '../defined-organization-gallery-post/defined-organization-gallery-post-relation-filter.input';
import { DefinedOrganizationGalleryTagRelationFilter } from '../defined-organization-gallery-tag/defined-organization-gallery-tag-relation-filter.input';

@InputType()
export class DefinedOrganizationGalleryPostTagWhereUniqueInput {

    @Field(() => DefinedOrganizationGalleryPostTagGalleryPostIdGalleryTagIdCompoundUniqueInput, {nullable:true})
    galleryPostId_galleryTagId?: DefinedOrganizationGalleryPostTagGalleryPostIdGalleryTagIdCompoundUniqueInput;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryPostTagWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryPostTagWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryPostTagWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    galleryPostId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    galleryTagId?: StringFilter;

    @Field(() => DefinedOrganizationGalleryPostRelationFilter, {nullable:true})
    post?: DefinedOrganizationGalleryPostRelationFilter;

    @Field(() => DefinedOrganizationGalleryTagRelationFilter, {nullable:true})
    tag?: DefinedOrganizationGalleryTagRelationFilter;
}
