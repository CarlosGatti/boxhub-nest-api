import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagUpdateWithoutTagInput } from './defined-organization-gallery-post-tag-update-without-tag.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutTagInput {

    @Field(() => DefinedOrganizationGalleryPostTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>;

    @Field(() => DefinedOrganizationGalleryPostTagUpdateWithoutTagInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateWithoutTagInput)
    data!: DefinedOrganizationGalleryPostTagUpdateWithoutTagInput;
}
