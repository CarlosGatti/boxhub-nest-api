import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagUpdateManyMutationInput } from './defined-organization-gallery-tag-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationGalleryTagArgs {

    @Field(() => DefinedOrganizationGalleryTagUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagUpdateManyMutationInput)
    data!: DefinedOrganizationGalleryTagUpdateManyMutationInput;

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereInput)
    where?: DefinedOrganizationGalleryTagWhereInput;
}
