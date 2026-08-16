import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagUpdateWithoutPostsInput } from './defined-organization-gallery-tag-update-without-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagCreateWithoutPostsInput } from './defined-organization-gallery-tag-create-without-posts.input';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';

@InputType()
export class DefinedOrganizationGalleryTagUpsertWithoutPostsInput {

    @Field(() => DefinedOrganizationGalleryTagUpdateWithoutPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagUpdateWithoutPostsInput)
    update!: DefinedOrganizationGalleryTagUpdateWithoutPostsInput;

    @Field(() => DefinedOrganizationGalleryTagCreateWithoutPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagCreateWithoutPostsInput)
    create!: DefinedOrganizationGalleryTagCreateWithoutPostsInput;

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereInput)
    where?: DefinedOrganizationGalleryTagWhereInput;
}
