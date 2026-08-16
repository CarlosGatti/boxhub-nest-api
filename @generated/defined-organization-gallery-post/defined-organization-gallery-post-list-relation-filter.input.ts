import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';

@InputType()
export class DefinedOrganizationGalleryPostListRelationFilter {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    every?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    some?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    none?: DefinedOrganizationGalleryPostWhereInput;
}
