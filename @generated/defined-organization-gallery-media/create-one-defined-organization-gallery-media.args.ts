import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateInput } from './defined-organization-gallery-media-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationGalleryMediaArgs {

    @Field(() => DefinedOrganizationGalleryMediaCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateInput)
    data!: DefinedOrganizationGalleryMediaCreateInput;
}
