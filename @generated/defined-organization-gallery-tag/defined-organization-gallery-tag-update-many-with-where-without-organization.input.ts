import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagScalarWhereInput } from './defined-organization-gallery-tag-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagUpdateManyMutationInput } from './defined-organization-gallery-tag-update-many-mutation.input';

@InputType()
export class DefinedOrganizationGalleryTagUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryTagScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagScalarWhereInput)
    where!: DefinedOrganizationGalleryTagScalarWhereInput;

    @Field(() => DefinedOrganizationGalleryTagUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagUpdateManyMutationInput)
    data!: DefinedOrganizationGalleryTagUpdateManyMutationInput;
}
