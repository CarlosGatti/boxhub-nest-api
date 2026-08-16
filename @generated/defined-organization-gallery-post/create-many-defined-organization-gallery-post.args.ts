import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateManyInput } from './defined-organization-gallery-post-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationGalleryPostArgs {

    @Field(() => [DefinedOrganizationGalleryPostCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateManyInput)
    data!: Array<DefinedOrganizationGalleryPostCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
