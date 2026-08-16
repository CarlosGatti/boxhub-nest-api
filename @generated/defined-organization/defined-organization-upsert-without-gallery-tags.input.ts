import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutGalleryTagsInput } from './defined-organization-update-without-gallery-tags.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutGalleryTagsInput } from './defined-organization-create-without-gallery-tags.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutGalleryTagsInput {

    @Field(() => DefinedOrganizationUpdateWithoutGalleryTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutGalleryTagsInput)
    update!: DefinedOrganizationUpdateWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationCreateWithoutGalleryTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutGalleryTagsInput)
    create!: DefinedOrganizationCreateWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
