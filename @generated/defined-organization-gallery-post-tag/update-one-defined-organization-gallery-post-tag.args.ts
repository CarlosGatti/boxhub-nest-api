import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagUpdateInput } from './defined-organization-gallery-post-tag-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationGalleryPostTagArgs {

    @Field(() => DefinedOrganizationGalleryPostTagUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateInput)
    data!: DefinedOrganizationGalleryPostTagUpdateInput;

    @Field(() => DefinedOrganizationGalleryPostTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>;
}
