import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostScalarWhereInput } from './defined-organization-gallery-post-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostUpdateManyMutationInput } from './defined-organization-gallery-post-update-many-mutation.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateManyWithWhereWithoutCreatedByInput {

    @Field(() => DefinedOrganizationGalleryPostScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostScalarWhereInput)
    where!: DefinedOrganizationGalleryPostScalarWhereInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateManyMutationInput)
    data!: DefinedOrganizationGalleryPostUpdateManyMutationInput;
}
