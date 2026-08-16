import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostUpdateWithoutTagsInput } from './defined-organization-gallery-post-update-without-tags.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutTagsInput {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutTagsInput)
    data!: DefinedOrganizationGalleryPostUpdateWithoutTagsInput;
}
