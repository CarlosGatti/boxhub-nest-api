import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostStatus } from '../prisma/defined-organization-gallery-post-status.enum';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutGalleryPostsInput } from '../defined-organization/defined-organization-create-nested-one-without-gallery-posts.input';
import { UserCreateNestedOneWithoutDefinedGalleryPostsCreatedInput } from '../user/user-create-nested-one-without-defined-gallery-posts-created.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateNestedOneWithoutCoverForPostInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-create-nested-one-without-cover-for-post.input';
import { DefinedOrganizationGalleryMediaCreateNestedManyWithoutPostInput } from '../defined-organization-gallery-media/defined-organization-gallery-media-create-nested-many-without-post.input';
import { DefinedOrganizationGalleryPostTagCreateNestedManyWithoutPostInput } from '../defined-organization-gallery-post-tag/defined-organization-gallery-post-tag-create-nested-many-without-post.input';

@InputType()
export class DefinedOrganizationGalleryPostCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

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

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutGalleryPostsInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutGalleryPostsInput;

    @Field(() => UserCreateNestedOneWithoutDefinedGalleryPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateNestedOneWithoutDefinedGalleryPostsCreatedInput)
    createdBy?: UserCreateNestedOneWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateNestedOneWithoutCoverForPostInput, {nullable:true})
    coverMedia?: DefinedOrganizationGalleryMediaCreateNestedOneWithoutCoverForPostInput;

    @Field(() => DefinedOrganizationGalleryMediaCreateNestedManyWithoutPostInput, {nullable:true})
    media?: DefinedOrganizationGalleryMediaCreateNestedManyWithoutPostInput;

    @Field(() => DefinedOrganizationGalleryPostTagCreateNestedManyWithoutPostInput, {nullable:true})
    tags?: DefinedOrganizationGalleryPostTagCreateNestedManyWithoutPostInput;
}
