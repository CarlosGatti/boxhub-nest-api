import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateManyInput } from './defined-organization-gallery-post-tag-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationGalleryPostTagArgs {

    @Field(() => [DefinedOrganizationGalleryPostTagCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagCreateManyInput)
    data!: Array<DefinedOrganizationGalleryPostTagCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
