import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagUpdateWithoutTagInput } from './defined-organization-gallery-post-tag-update-without-tag.input';
import { DefinedOrganizationGalleryPostTagCreateWithoutTagInput } from './defined-organization-gallery-post-tag-create-without-tag.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutTagInput {

    @Field(() => DefinedOrganizationGalleryPostTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>;

    @Field(() => DefinedOrganizationGalleryPostTagUpdateWithoutTagInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateWithoutTagInput)
    update!: DefinedOrganizationGalleryPostTagUpdateWithoutTagInput;

    @Field(() => DefinedOrganizationGalleryPostTagCreateWithoutTagInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagCreateWithoutTagInput)
    create!: DefinedOrganizationGalleryPostTagCreateWithoutTagInput;
}
