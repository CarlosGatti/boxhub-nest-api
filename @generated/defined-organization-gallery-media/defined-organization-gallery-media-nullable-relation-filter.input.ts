import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';

@InputType()
export class DefinedOrganizationGalleryMediaNullableRelationFilter {

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    is?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    isNot?: DefinedOrganizationGalleryMediaWhereInput;
}
