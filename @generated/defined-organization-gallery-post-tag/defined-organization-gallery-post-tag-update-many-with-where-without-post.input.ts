import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagScalarWhereInput } from './defined-organization-gallery-post-tag-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutPostInput } from './defined-organization-gallery-post-tag-unchecked-update-many-without-post.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutPostInput {

    @Field(() => DefinedOrganizationGalleryPostTagScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagScalarWhereInput)
    where!: DefinedOrganizationGalleryPostTagScalarWhereInput;

    @Field(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutPostInput)
    data!: DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutPostInput;
}
