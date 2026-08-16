import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateWithoutPostInput } from './defined-organization-gallery-post-tag-create-without-post.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput } from './defined-organization-gallery-post-tag-create-or-connect-without-post.input';
import { DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope } from './defined-organization-gallery-post-tag-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutPostInput {

    @Field(() => [DefinedOrganizationGalleryPostTagCreateWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateWithoutPostInput)
    create?: Array<DefinedOrganizationGalleryPostTagCreateWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput>;

    @Field(() => DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>>;
}
