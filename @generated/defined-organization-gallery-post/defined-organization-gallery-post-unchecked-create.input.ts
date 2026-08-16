import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostStatus } from '../prisma/defined-organization-gallery-post-status.enum';
import { DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutPostInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-unchecked-create-nested-many-without-post.input';
import { DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutPostInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-unchecked-create-nested-many-without-post.input';

@InputType()
export class DefinedOrganizationGalleryPostUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:true})
    caption?: string;

    @Field(() => Date, {nullable:true})
    eventDate?: Date | string;

    @Field(() => String, {nullable:true})
    venue?: string;

    @Field(() => String, {nullable:true})
    city?: string;

    @Field(() => String, {nullable:true})
    stateCode?: string;

    @Field(() => String, {nullable:true})
    stateName?: string;

    @Field(() => String, {nullable:true})
    locationLabel?: string;

    @Field(() => DefinedOrganizationGalleryPostStatus, {nullable:true})
    status?: keyof typeof DefinedOrganizationGalleryPostStatus;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => String, {nullable:true})
    coverMediaId?: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutPostInput, {nullable:true})
    media?: DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutPostInput;

    @Field(() => DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutPostInput, {nullable:true})
    tags?: DefinedOrganizationGalleryPostTagUncheckedCreateNestedManyWithoutPostInput;
}
