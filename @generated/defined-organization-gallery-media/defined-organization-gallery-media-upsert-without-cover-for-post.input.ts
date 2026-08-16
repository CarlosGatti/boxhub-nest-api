import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput } from './defined-organization-gallery-media-update-without-cover-for-post.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput } from './defined-organization-gallery-media-create-without-cover-for-post.input';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';

@InputType()
export class DefinedOrganizationGalleryMediaUpsertWithoutCoverForPostInput {

    @Field(() => DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput)
    update!: DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput)
    create!: DefinedOrganizationGalleryMediaCreateWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereInput)
    where?: DefinedOrganizationGalleryMediaWhereInput;
}
