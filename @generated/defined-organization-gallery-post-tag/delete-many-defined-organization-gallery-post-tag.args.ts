import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagWhereInput } from './defined-organization-gallery-post-tag-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationGalleryPostTagArgs {

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereInput)
    where?: DefinedOrganizationGalleryPostTagWhereInput;
}
