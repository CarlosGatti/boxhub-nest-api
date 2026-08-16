import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutOrganizationInput } from './defined-organization-gallery-post-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput } from './defined-organization-gallery-post-create-or-connect-without-organization.input';
import { DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-organization-gallery-post-upsert-with-where-unique-without-organization.input';
import { DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope } from './defined-organization-gallery-post-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-organization-gallery-post-update-with-where-unique-without-organization.input';
import { DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutOrganizationInput } from './defined-organization-gallery-post-update-many-with-where-without-organization.input';
import { DefinedOrganizationGalleryPostScalarWhereInput } from './defined-organization-gallery-post-scalar-where.input';

@InputType()
export class DefinedOrganizationGalleryPostUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedOrganizationGalleryPostCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationGalleryPostCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope;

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

    @Field(() => [DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryPostScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationGalleryPostScalarWhereInput>;
}
