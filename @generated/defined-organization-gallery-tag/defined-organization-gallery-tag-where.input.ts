import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { DefinedOrganizationGalleryPostTagListRelationFilter } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-list-relation-filter.input';

@InputType()
export class DefinedOrganizationGalleryTagWhereInput {

    @Field(() => [DefinedOrganizationGalleryTagWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryTagWhereInput>;

    @Field(() => [DefinedOrganizationGalleryTagWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryTagWhereInput>;

    @Field(() => [DefinedOrganizationGalleryTagWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryTagWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
