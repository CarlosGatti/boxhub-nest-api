import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput } from './defined-organization-gallery-post-update-without-organization.input';
import { DefinedOrganizationGalleryPostCreateWithoutOrganizationInput } from './defined-organization-gallery-post-create-without-organization.input';

@InputType()
export class DefinedOrganizationGalleryPostUpsertWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput)
    update!: DefinedOrganizationGalleryPostUpdateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutOrganizationInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutOrganizationInput;
}
