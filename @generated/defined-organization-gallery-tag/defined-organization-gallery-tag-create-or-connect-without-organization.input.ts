import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagCreateWithoutOrganizationInput } from './defined-organization-gallery-tag-create-without-organization.input';

@InputType()
export class DefinedOrganizationGalleryTagCreateOrConnectWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationGalleryTagCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagCreateWithoutOrganizationInput)
    create!: DefinedOrganizationGalleryTagCreateWithoutOrganizationInput;
}
