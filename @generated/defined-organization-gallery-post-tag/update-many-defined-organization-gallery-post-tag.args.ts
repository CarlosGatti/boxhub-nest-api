import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagUncheckedUpdateManyInput } from './defined-organization-gallery-post-tag-unchecked-update-many.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagWhereInput } from './defined-organization-gallery-post-tag-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationGalleryPostTagArgs {

    @Field(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyInput)
    data!: DefinedOrganizationGalleryPostTagUncheckedUpdateManyInput;

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereInput)
    where?: DefinedOrganizationGalleryPostTagWhereInput;
}
