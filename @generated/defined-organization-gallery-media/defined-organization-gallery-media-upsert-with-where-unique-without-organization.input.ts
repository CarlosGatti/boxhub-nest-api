import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaUpdateWithoutOrganizationInput } from './defined-organization-gallery-media-update-without-organization.input';
import { DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput } from './defined-organization-gallery-media-create-without-organization.input';

@InputType()
export class DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => DefinedOrganizationGalleryMediaUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateWithoutOrganizationInput)
    update!: DefinedOrganizationGalleryMediaUpdateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput)
    create!: DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput;
}
