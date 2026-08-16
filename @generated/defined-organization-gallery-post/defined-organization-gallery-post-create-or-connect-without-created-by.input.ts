import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateWithoutCreatedByInput } from './defined-organization-gallery-post-create-without-created-by.input';

@InputType()
export class DefinedOrganizationGalleryPostCreateOrConnectWithoutCreatedByInput {

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutCreatedByInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutCreatedByInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutCreatedByInput;
}
