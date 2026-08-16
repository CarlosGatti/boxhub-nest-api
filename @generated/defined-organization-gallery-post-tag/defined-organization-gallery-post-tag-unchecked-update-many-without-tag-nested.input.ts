import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateWithoutTagInput } from './defined-organization-gallery-post-tag-create-without-tag.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput } from './defined-organization-gallery-post-tag-create-or-connect-without-tag.input';
import { DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutTagInput } from './defined-organization-gallery-post-tag-upsert-with-where-unique-without-tag.input';
import { DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope } from './defined-organization-gallery-post-tag-create-many-tag-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutTagInput } from './defined-organization-gallery-post-tag-update-with-where-unique-without-tag.input';
import { DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutTagInput } from './defined-organization-gallery-post-tag-update-many-with-where-without-tag.input';
import { DefinedOrganizationGalleryPostTagScalarWhereInput } from './defined-organization-gallery-post-tag-scalar-where.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagNestedInput {

    @Field(() => [DefinedOrganizationGalleryPostTagCreateWithoutTagInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateWithoutTagInput)
    create?: Array<DefinedOrganizationGalleryPostTagCreateWithoutTagInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutTagInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutTagInput)
    upsert?: Array<DefinedOrganizationGalleryPostTagUpsertWithWhereUniqueWithoutTagInput>;

    @Field(() => DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope;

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

    @Field(() => [DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutTagInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutTagInput)
    update?: Array<DefinedOrganizationGalleryPostTagUpdateWithWhereUniqueWithoutTagInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutTagInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutTagInput)
    updateMany?: Array<DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutTagInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationGalleryPostTagScalarWhereInput>;
}
