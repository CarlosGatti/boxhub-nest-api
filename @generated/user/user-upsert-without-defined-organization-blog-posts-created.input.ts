import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-update-without-defined-organization-blog-posts-created.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-create-without-defined-organization-blog-posts-created.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutDefinedOrganizationBlogPostsCreatedInput {

    @Field(() => UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput)
    update!: UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput;

    @Field(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput)
    create!: UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
