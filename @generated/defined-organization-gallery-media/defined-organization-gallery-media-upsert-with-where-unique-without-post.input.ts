import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaUpdateWithoutPostInput } from './defined-organization-gallery-media-update-without-post.input';
import { DefinedOrganizationGalleryMediaCreateWithoutPostInput } from './defined-organization-gallery-media-create-without-post.input';

@InputType()
export class DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutPostInput {

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => DefinedOrganizationGalleryMediaUpdateWithoutPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateWithoutPostInput)
    update!: DefinedOrganizationGalleryMediaUpdateWithoutPostInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateWithoutPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutPostInput)
    create!: DefinedOrganizationGalleryMediaCreateWithoutPostInput;
}
