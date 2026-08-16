import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-update-without-defined-organization-blog-posts-created.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutDefinedOrganizationBlogPostsCreatedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput)
    data!: UserUpdateWithoutDefinedOrganizationBlogPostsCreatedInput;
}
