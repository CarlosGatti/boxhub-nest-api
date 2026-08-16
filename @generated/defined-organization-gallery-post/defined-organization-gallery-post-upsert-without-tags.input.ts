import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUpdateWithoutTagsInput } from './defined-organization-gallery-post-update-without-tags.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateWithoutTagsInput } from './defined-organization-gallery-post-create-without-tags.input';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';

@InputType()
export class DefinedOrganizationGalleryPostUpsertWithoutTagsInput {

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutTagsInput)
    update!: DefinedOrganizationGalleryPostUpdateWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutTagsInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutTagsInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;
}
