import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateManyInput } from './defined-organization-gallery-media-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationGalleryMediaArgs {

    @Field(() => [DefinedOrganizationGalleryMediaCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateManyInput)
    data!: Array<DefinedOrganizationGalleryMediaCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
