import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateWithoutPostInput } from './defined-organization-gallery-post-tag-create-without-post.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput } from './defined-organization-gallery-post-tag-create-or-connect-without-post.input';
import { DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutPostInput } from './defined-organization-gallery-post-tag-upsert-with-where-unique-without-post.input';
import { DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope } from './defined-organization-gallery-post-tag-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutPostInput } from './defined-organization-gallery-post-tag-update-with-where-unique-without-post.input';
import { DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutPostInput } from './defined-organization-gallery-post-tag-update-many-with-where-without-post.input';
import { DefinedOrganizationGalleryPostTagScalarWhereInput } from './defined-organization-gallery-post-tag-scalar-where.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutPostNestedInput {

    @Field(() => [DefinedOrganizationGalleryPostTagCreateWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateWithoutPostInput)
    create?: Array<DefinedOrganizationGalleryPostTagCreateWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostTagCreateOrConnectWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutPostInput)
    upsert?: Array<DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutPostInput>;

    @Field(() => DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>>;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>>;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>>;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>>;

    @Field(() => [DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutPostInput)
    update?: Array<DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutPostInput)
    updateMany?: Array<DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationGalleryPostTagScalarWhereInput>;
}
