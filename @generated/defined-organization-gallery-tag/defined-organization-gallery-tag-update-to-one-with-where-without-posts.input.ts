import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagUpdateWithoutPostsInput } from './defined-organization-gallery-tag-update-without-posts.input';

@InputType()
export class DefinedOrganizationGalleryTagUpdateToOneWithWhereWithoutPostsInput {

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereInput)
    where?: DefinedOrganizationGalleryTagWhereInput;

    @Field(() => DefinedOrganizationGalleryTagUpdateWithoutPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagUpdateWithoutPostsInput)
    data!: DefinedOrganizationGalleryTagUpdateWithoutPostsInput;
}
