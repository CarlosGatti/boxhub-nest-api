import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutCreatedByInput } from './defined-organization-gallery-post-create-without-created-by.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput } from './defined-organization-gallery-post-create-or-connect-without-created-by.input';
import { DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope } from './defined-organization-gallery-post-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutCreatedByInput {

    @Field(() => [DefinedOrganizationGalleryPostCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutCreatedByInput)
    create?: Array<DefinedOrganizationGalleryPostCreateWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput>;

    @Field(() => DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostCreateManyCreatedByInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>>;
}
