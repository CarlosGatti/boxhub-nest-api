import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagCreateWithoutPostInput } from './defined-organization-gallery-post-tag-create-without-post.input';

@InputType()
export class DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput {

    @Field(() => DefinedOrganizationGalleryPostTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>;

    @Field(() => DefinedOrganizationGalleryPostTagCreateWithoutPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagCreateWithoutPostInput)
    create!: DefinedOrganizationGalleryPostTagCreateWithoutPostInput;
}
