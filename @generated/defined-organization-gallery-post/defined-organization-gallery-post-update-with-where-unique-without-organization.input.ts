import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput } from './defined-organization-gallery-post-update-without-organization.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput)
    data!: DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput;
}
