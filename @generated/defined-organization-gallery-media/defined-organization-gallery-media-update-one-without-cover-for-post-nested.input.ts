import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput } from './defined-organization-gallery-media-create-without-cover-for-post.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput } from './defined-organization-gallery-media-create-or-connect-without-cover-for-post.input';
import { DefinedOrganizationGalleryMediaUpsertWithoutCoverForPostInput } from './defined-organization-gallery-media-upsert-without-cover-for-post.input';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { DefinedOrganizationGalleryMediaUpdateToOneWithWhereWithoutCoverForPostInput } from './defined-organization-gallery-media-update-to-one-with-where-without-cover-for-post.input';

@InputType()
export class DefinedOrganizationGalleryMediaUpdateOneWithoutCoverForPostNestedInput {

    @Field(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput)
    create?: DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput)
    connectOrCreate?: DefinedOrganizationGalleryMediaCreateOrConnectWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaUpsertWithoutCoverForPostInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpsertWithoutCoverForPostInput)
    upsert?: DefinedOrganizationGalleryMediaUpsertWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereInput)
    disconnect?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereInput)
    delete?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => DefinedOrganizationGalleryMediaUpdateToOneWithWhereWithoutCoverForPostInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpdateToOneWithWhereWithoutCoverForPostInput)
    update?: DefinedOrganizationGalleryMediaUpdateToOneWithWhereWithoutCoverForPostInput;
}
