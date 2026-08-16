import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutTagsInput } from './defined-organization-gallery-post-create-without-tags.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput } from './defined-organization-gallery-post-create-or-connect-without-tags.input';
import { DefinedOrganizationGalleryPostUpsertWithoutTagsInput } from './defined-organization-gallery-post-upsert-without-tags.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutTagsInput } from './defined-organization-gallery-post-update-to-one-with-where-without-tags.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateOneRequiredWithoutTagsNestedInput {

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput)
    create?: DefinedOrganizationGalleryPostCreateWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput)
    connectOrCreate?: DefinedOrganizationGalleryPostCreateOrConnectWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryPostUpsertWithoutTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpsertWithoutTagsInput)
    upsert?: DefinedOrganizationGalleryPostUpsertWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutTagsInput)
    update?: DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutTagsInput;
}
