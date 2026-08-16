import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutTagInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-unchecked-create-nested-many-without-tag.input';

@InputType()
export class DefinedOrganizationGalleryTagUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutTagInput, {nullable:true})
    posts?: DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutTagInput;
}
