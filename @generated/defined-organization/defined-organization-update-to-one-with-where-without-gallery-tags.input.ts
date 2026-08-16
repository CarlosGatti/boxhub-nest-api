import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutGalleryTagsInput } from './defined-organization-update-without-gallery-tags.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutGalleryTagsInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutGalleryTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutGalleryTagsInput)
    data!: DefinedOrganizationUpdateWithoutGalleryTagsInput;
}
