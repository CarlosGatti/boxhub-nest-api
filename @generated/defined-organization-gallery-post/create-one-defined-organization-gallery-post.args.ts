import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateInput } from './defined-organization-gallery-post-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationGalleryPostArgs {

    @Field(() => DefinedOrganizationGalleryPostCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateInput)
    data!: DefinedOrganizationGalleryPostCreateInput;
}
