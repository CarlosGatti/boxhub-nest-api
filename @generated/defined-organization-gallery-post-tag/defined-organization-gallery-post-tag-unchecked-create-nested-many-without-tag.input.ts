import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateWithoutTagInput } from './defined-organization-gallery-post-tag-create-without-tag.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput } from './defined-organization-gallery-post-tag-create-or-connect-without-tag.input';
import { DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope } from './defined-organization-gallery-post-tag-create-many-tag-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutTagInput {

    @Field(() => [DefinedOrganizationGalleryPostTagCreateWithoutTagInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateWithoutTagInput)
    create?: Array<DefinedOrganizationGalleryPostTagCreateWithoutTagInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostTagCreateOrConnectWithoutTagInput>;

    @Field(() => DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryPostTagWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>>;
}
