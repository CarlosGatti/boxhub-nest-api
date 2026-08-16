import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput } from './defined-organization-gallery-media-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput } from './defined-organization-gallery-media-create-or-connect-without-organization.input';
import { DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope } from './defined-organization-gallery-media-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationGalleryMediaCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>>;
}
