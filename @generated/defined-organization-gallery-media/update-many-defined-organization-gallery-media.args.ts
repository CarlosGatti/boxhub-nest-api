import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaUpdateManyMutationInput } from './defined-organization-gallery-media-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationGalleryMediaArgs {

    @Field(() => DefinedOrganizationGalleryMediaUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateManyMutationInput)
    data!: DefinedOrganizationGalleryMediaUpdateManyMutationInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereInput)
    where?: DefinedOrganizationGalleryMediaWhereInput;
}
