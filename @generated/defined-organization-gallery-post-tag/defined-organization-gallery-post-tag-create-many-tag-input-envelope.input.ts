import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateManyTagInput } from './defined-organization-gallery-post-tag-create-many-tag.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationGalleryPostTagCreateManyTagInputEnvelope {

    @Field(() => [DefinedOrganizationGalleryPostTagCreateManyTagInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagCreateManyTagInput)
    data!: Array<DefinedOrganizationGalleryPostTagCreateManyTagInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
