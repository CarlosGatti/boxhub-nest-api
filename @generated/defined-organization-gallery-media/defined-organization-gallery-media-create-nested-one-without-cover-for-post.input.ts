import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput } from './defined-organization-gallery-media-create-without-cover-for-post.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput } from './defined-organization-gallery-media-create-or-connect-without-cover-for-post.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryMediaCreateNestedOneWithoutCoverForPostInput {

    @Field(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput)
    create?: DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput)
    connectOrCreate?: DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;
}
