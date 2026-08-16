import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagCreateInput } from './defined-organization-gallery-post-tag-create.input';
import { DefinedOrganizationGalleryPostTagUpdateInput } from './defined-organization-gallery-post-tag-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationGalleryPostTagArgs {

    @Field(() => DefinedOrganizationGalleryPostTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>;

    @Field(() => DefinedOrganizationGalleryPostTagCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagCreateInput)
    create!: DefinedOrganizationGalleryPostTagCreateInput;

    @Field(() => DefinedOrganizationGalleryPostTagUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateInput)
    update!: DefinedOrganizationGalleryPostTagUpdateInput;
}
