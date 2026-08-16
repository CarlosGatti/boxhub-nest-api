import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';

@InputType()
export class DefinedOrganizationGalleryTagListRelationFilter {

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    every?: DefinedOrganizationGalleryTagWhereInput;

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    some?: DefinedOrganizationGalleryTagWhereInput;

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    none?: DefinedOrganizationGalleryTagWhereInput;
}
