import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagScalarWhereInput } from './defined-organization-gallery-post-tag-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagInput } from './defined-organization-gallery-post-tag-unchecked-update-many-without-tag.input';

@InputType()
export class DefinedOrganizationGalleryPostTagUpdateManyWithWhereWithoutTagInput {

    @Field(() => DefinedOrganizationGalleryPostTagScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagScalarWhereInput)
    where!: DefinedOrganizationGalleryPostTagScalarWhereInput;

    @Field(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagInput)
    data!: DefinedOrganizationGalleryPostTagUncheckedUpdateManyWithoutTagInput;
}
