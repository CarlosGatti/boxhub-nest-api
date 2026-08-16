import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationGalleryPostArgs {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;
}
