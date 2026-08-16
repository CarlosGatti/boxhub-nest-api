import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCreateManyInput } from './defined-organization-gallery-tag-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationGalleryTagArgs {

    @Field(() => [DefinedOrganizationGalleryTagCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagCreateManyInput)
    data!: Array<DefinedOrganizationGalleryTagCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
