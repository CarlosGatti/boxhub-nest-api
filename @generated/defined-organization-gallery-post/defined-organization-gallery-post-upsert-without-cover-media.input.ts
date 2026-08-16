import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput } from './defined-organization-gallery-post-update-without-cover-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput } from './defined-organization-gallery-post-create-without-cover-media.input';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';

@InputType()
export class DefinedOrganizationGalleryPostUpsertWithoutCoverMediaInput {

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput)
    update!: DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;
}
