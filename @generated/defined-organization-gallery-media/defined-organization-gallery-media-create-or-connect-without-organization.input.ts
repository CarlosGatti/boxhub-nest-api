import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput } from './defined-organization-gallery-media-create-without-organization.input';

@InputType()
export class DefinedOrganizationGalleryMediaCreateOrConnectWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput)
    create!: DefinedOrganizationGalleryMediaCreateWithoutOrganizationInput;
}
