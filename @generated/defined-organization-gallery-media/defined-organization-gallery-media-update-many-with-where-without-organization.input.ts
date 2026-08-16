import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaScalarWhereInput } from './defined-organization-gallery-media-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaUpdateManyMutationInput } from './defined-organization-gallery-media-update-many-mutation.input';

@InputType()
export class DefinedOrganizationGalleryMediaUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedOrganizationGalleryMediaScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaScalarWhereInput)
    where!: DefinedOrganizationGalleryMediaScalarWhereInput;

    @Field(() => DefinedOrganizationGalleryMediaUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateManyMutationInput)
    data!: DefinedOrganizationGalleryMediaUpdateManyMutationInput;
}
