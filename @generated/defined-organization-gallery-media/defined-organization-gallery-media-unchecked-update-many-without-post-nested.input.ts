import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateWithoutPostInput } from './defined-organization-gallery-media-create-without-post.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput } from './defined-organization-gallery-media-create-or-connect-without-post.input';
import { DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutPostInput } from './defined-organization-gallery-media-upsert-with-where-unique-without-post.input';
import { DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope } from './defined-organization-gallery-media-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutPostInput } from './defined-organization-gallery-media-update-with-where-unique-without-post.input';
import { DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutPostInput } from './defined-organization-gallery-media-update-many-with-where-without-post.input';
import { DefinedOrganizationGalleryMediaScalarWhereInput } from './defined-organization-gallery-media-scalar-where.input';

@InputType()
export class DefinedOrganizationGalleryMediaUncheckedUpdateManyWithoutPostNestedInput {

    @Field(() => [DefinedOrganizationGalleryMediaCreateWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutPostInput)
    create?: Array<DefinedOrganizationGalleryMediaCreateWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutPostInput)
    upsert?: Array<DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutPostInput>;

    @Field(() => DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope)
    createMany?: DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>>;

    @Field(() => [DefinedOrganizationGalleryMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>>;

    @Field(() => [DefinedOrganizationGalleryMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>>;

    @Field(() => [DefinedOrganizationGalleryMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>>;

    @Field(() => [DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutPostInput)
    update?: Array<DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutPostInput)
    updateMany?: Array<DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryMediaScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationGalleryMediaScalarWhereInput>;
}
