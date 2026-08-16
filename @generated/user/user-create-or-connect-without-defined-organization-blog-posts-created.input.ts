import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-create-without-defined-organization-blog-posts-created.input';

@InputType()
export class UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput)
    create!: UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput;
}
