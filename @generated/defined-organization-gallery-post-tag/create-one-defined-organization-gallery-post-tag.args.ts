import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateInput } from './defined-organization-gallery-post-tag-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationGalleryPostTagArgs {

    @Field(() => DefinedOrganizationGalleryPostTagCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagCreateInput)
    data!: DefinedOrganizationGalleryPostTagCreateInput;
}
