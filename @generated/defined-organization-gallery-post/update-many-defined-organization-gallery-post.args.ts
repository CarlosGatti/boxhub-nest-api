import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUpdateManyMutationInput } from './defined-organization-gallery-post-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationGalleryPostArgs {

    @Field(() => DefinedOrganizationGalleryPostUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateManyMutationInput)
    data!: DefinedOrganizationGalleryPostUpdateManyMutationInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;
}
