import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagCreateInput } from './defined-organization-gallery-tag-create.input';
import { DefinedOrganizationGalleryTagUpdateInput } from './defined-organization-gallery-tag-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationGalleryTagArgs {

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationGalleryTagCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagCreateInput)
    create!: DefinedOrganizationGalleryTagCreateInput;

    @Field(() => DefinedOrganizationGalleryTagUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagUpdateInput)
    update!: DefinedOrganizationGalleryTagUpdateInput;
}
