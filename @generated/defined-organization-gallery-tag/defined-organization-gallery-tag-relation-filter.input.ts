import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';

@InputType()
export class DefinedOrganizationGalleryTagRelationFilter {

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    is?: DefinedOrganizationGalleryTagWhereInput;

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    isNot?: DefinedOrganizationGalleryTagWhereInput;
}
