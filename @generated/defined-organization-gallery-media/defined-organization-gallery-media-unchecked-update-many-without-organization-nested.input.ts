import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput } from './defined-organization-gallery-media-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput } from './defined-organization-gallery-media-create-or-connect-without-organization.input';
import { DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-organization-gallery-media-upsert-with-where-unique-without-organization.input';
import { DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope } from './defined-organization-gallery-media-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-organization-gallery-media-update-with-where-unique-without-organization.input';
import { DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutOrganizationInput } from './defined-organization-gallery-media-update-many-with-where-without-organization.input';
import { DefinedOrganizationGalleryMediaScalarWhereInput } from './defined-organization-gallery-media-scalar-where.input';

@InputType()
export class DefinedOrganizationGalleryMediaUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedOrganizationGalleryMediaUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope;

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

    @Field(() => [DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedOrganizationGalleryMediaUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryMediaScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationGalleryMediaScalarWhereInput>;
}
