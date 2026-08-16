import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';

@InputType()
export class DefinedOrganizationGalleryMediaListRelationFilter {

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    every?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    some?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    none?: DefinedOrganizationGalleryMediaWhereInput;
}
