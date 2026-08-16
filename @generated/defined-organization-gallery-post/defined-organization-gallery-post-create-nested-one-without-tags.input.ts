import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutTagsInput } from './defined-organization-gallery-post-create-without-tags.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput } from './defined-organization-gallery-post-create-or-connect-without-tags.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryPostCreateNestedOneWithoutTagsInput {

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput)
    create?: DefinedOrganizationGalleryPostCreateWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput)
    connectOrCreate?: DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;
}
