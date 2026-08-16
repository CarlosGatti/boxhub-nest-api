import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagOrganizationIdSlugCompoundUniqueInput } from './defined-organization-gallery-tag-organization-id-slug-compound-unique.input';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { DefinedOrganizationGalleryPostTagListRelationFilter } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-list-relation-filter.input';

@InputType()
export class DefinedOrganizationGalleryTagWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => DefinedOrganizationGalleryTagOrganizationIdSlugCompoundUniqueInput, {nullable:true})
    organizationId_slug?: DefinedOrganizationGalleryTagOrganizationIdSlugCompoundUniqueInput;

    @Field(() => [DefinedOrganizationGalleryTagWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryTagWhereInput>;

    @Field(() => [DefinedOrganizationGalleryTagWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryTagWhereInput>;

    @Field(() => [DefinedOrganizationGalleryTagWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryTagWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    slug?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => DefinedOrganizationGalleryPostTagListRelationFilter, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagListRelationFilter;
}
