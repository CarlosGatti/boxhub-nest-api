import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateWithoutTagsInput } from './defined-organization-gallery-post-create-without-tags.input';

@InputType()
export class DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput {

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutTagsInput;
}
