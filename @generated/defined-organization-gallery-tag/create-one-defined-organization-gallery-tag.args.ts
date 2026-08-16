import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCreateInput } from './defined-organization-gallery-tag-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationGalleryTagArgs {

    @Field(() => DefinedOrganizationGalleryTagCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagCreateInput)
    data!: DefinedOrganizationGalleryTagCreateInput;
}
