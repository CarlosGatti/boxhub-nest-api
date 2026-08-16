import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutGalleryPostsInput } from './defined-organization-update-without-gallery-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutGalleryPostsInput } from './defined-organization-create-without-gallery-posts.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutGalleryPostsInput {

    @Field(() => DefinedOrganizationUpdateWithoutGalleryPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutGalleryPostsInput)
    update!: DefinedOrganizationUpdateWithoutGalleryPostsInput;

    @Field(() => DefinedOrganizationCreateWithoutGalleryPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutGalleryPostsInput)
    create!: DefinedOrganizationCreateWithoutGalleryPostsInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
