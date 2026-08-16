import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCreateWithoutOrganizationInput } from './defined-organization-gallery-tag-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagCreateOrConnectWithoutOrganizationInput } from './defined-organization-gallery-tag-create-or-connect-without-organization.input';
import { DefinedOrganizationGalleryTagUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-organization-gallery-tag-upsert-with-where-unique-without-organization.input';
import { DefinedOrganizationGalleryTagCreateManyOrganizationInputEnvelope } from './defined-organization-gallery-tag-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { DefinedOrganizationGalleryTagUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-organization-gallery-tag-update-with-where-unique-without-organization.input';
import { DefinedOrganizationGalleryTagUpdateManyWithWhereWithoutOrganizationInput } from './defined-organization-gallery-tag-update-many-with-where-without-organization.input';
import { DefinedOrganizationGalleryTagScalarWhereInput } from './defined-organization-gallery-tag-scalar-where.input';

@InputType()
export class DefinedOrganizationGalleryTagUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedOrganizationGalleryTagCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationGalleryTagCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryTagCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryTagCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryTagUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedOrganizationGalleryTagUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationGalleryTagCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationGalleryTagCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationGalleryTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationGalleryTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationGalleryTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationGalleryTagUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedOrganizationGalleryTagUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryTagUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedOrganizationGalleryTagUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryTagScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationGalleryTagScalarWhereInput>;
}
