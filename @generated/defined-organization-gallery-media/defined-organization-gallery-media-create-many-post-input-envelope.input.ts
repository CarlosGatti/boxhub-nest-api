import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateManyPostInput } from './defined-organization-gallery-media-create-many-post.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope {

    @Field(() => [DefinedOrganizationGalleryMediaCreateManyPostInput], {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateManyPostInput)
    data!: Array<DefinedOrganizationGalleryMediaCreateManyPostInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
