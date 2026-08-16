import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagWhereInput } from './defined-organization-gallery-post-tag-where.input';

@InputType()
export class DefinedOrganizationGalleryPostTagListRelationFilter {

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    every?: DefinedOrganizationGalleryPostTagWhereInput;

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    some?: DefinedOrganizationGalleryPostTagWhereInput;

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    none?: DefinedOrganizationGalleryPostTagWhereInput;
}
