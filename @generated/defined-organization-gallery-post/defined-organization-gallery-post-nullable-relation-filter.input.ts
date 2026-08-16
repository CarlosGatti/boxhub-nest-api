import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';

@InputType()
export class DefinedOrganizationGalleryPostNullableRelationFilter {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    is?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    isNot?: DefinedOrganizationGalleryPostWhereInput;
}
