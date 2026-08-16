import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagCreateManyPostInput } from './defined-organization-gallery-post-tag-create-many-post.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationGalleryPostTagCreateManyPostInputEnvelope {

    @Field(() => [DefinedOrganizationGalleryPostTagCreateManyPostInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagCreateManyPostInput)
    data!: Array<DefinedOrganizationGalleryPostTagCreateManyPostInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
