import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-create-without-defined-organization-blog-posts-created.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-create-or-connect-without-defined-organization-blog-posts-created.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutDefinedOrganizationBlogPostsCreatedInput {

    @Field(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput)
    create?: UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput;

    @Field(() => UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
