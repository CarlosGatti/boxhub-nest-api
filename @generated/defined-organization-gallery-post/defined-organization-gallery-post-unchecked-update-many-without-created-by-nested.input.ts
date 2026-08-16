import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutCreatedByInput } from './defined-organization-gallery-post-create-without-created-by.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput } from './defined-organization-gallery-post-create-or-connect-without-created-by.input';
import { DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutCreatedByInput } from './defined-organization-gallery-post-upsert-with-where-unique-without-created-by.input';
import { DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope } from './defined-organization-gallery-post-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutCreatedByInput } from './defined-organization-gallery-post-update-with-where-unique-without-created-by.input';
import { DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutCreatedByInput } from './defined-organization-gallery-post-update-many-with-where-without-created-by.input';
import { DefinedOrganizationGalleryPostScalarWhereInput } from './defined-organization-gallery-post-scalar-where.input';

@InputType()
export class DefinedOrganizationGalleryPostUncheckedUpdateManyWithoutCreatedByNestedInput {

    @Field(() => [DefinedOrganizationGalleryPostCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutCreatedByInput)
    create?: Array<DefinedOrganizationGalleryPostCreateWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutCreatedByInput)
    upsert?: Array<DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>>;

    @Field(() => [DefinedOrganizationGalleryPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>>;

    @Field(() => [DefinedOrganizationGalleryPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>>;

    @Field(() => [DefinedOrganizationGalleryPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>>;

    @Field(() => [DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutCreatedByInput)
    update?: Array<DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutCreatedByInput)
    updateMany?: Array<DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationGalleryPostScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationGalleryPostScalarWhereInput>;
}
