import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUncheckedCreateNestedOneWithoutCoverMediaInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-unchecked-create-nested-one-without-cover-media.input';

@InputType()
export class DefinedOrganizationGalleryMediaUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    galleryPostId!: string;

    @Field(() => Int, {nullable:true})
    position?: number;

    @Field(() => String, {nullable:true})
    kind?: string;

    @Field(() => String, {nullable:true})
    alt?: string;

    @Field(() => Int, {nullable:true})
    width?: number;

    @Field(() => Int, {nullable:true})
    height?: number;

    @Field(() => Int, {nullable:true})
    bytes?: number;

    @Field(() => String, {nullable:false})
    mime!: string;

    @Field(() => String, {nullable:false})
    storageKey!: string;

    @Field(() => String, {nullable:false})
    url!: string;

    @Field(() => String, {nullable:false})
    thumbUrl!: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => DefinedOrganizationGalleryPostUncheckedCreateNestedOneWithoutCoverMediaInput, {nullable:true})
    coverForPost?: DefinedOrganizationGalleryPostUncheckedCreateNestedOneWithoutCoverMediaInput;
}
