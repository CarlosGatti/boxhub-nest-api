import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUpdateWithoutMediaInput } from './defined-organization-gallery-post-update-without-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateWithoutMediaInput } from './defined-organization-gallery-post-create-without-media.input';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';

@InputType()
export class DefinedOrganizationGalleryPostUpsertWithoutMediaInput {

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutMediaInput)
    update!: DefinedOrganizationGalleryPostUpdateWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;
}
