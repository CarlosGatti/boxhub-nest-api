import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagUpdateWithoutOrganizationInput } from './defined-organization-gallery-tag-update-without-organization.input';

@InputType()
export class DefinedOrganizationGalleryTagUpdateWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationGalleryTagUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagUpdateWithoutOrganizationInput)
    data!: DefinedOrganizationGalleryTagUpdateWithoutOrganizationInput;
}
