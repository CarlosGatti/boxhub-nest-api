import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput } from './defined-organization-gallery-media-create-without-cover-for-post.input';

@InputType()
export class DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput {

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput)
    create!: DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput;
}
