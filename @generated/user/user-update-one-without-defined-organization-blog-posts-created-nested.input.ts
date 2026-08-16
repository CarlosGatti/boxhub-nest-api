import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-create-without-defined-organization-blog-posts-created.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-create-or-connect-without-defined-organization-blog-posts-created.input';
import { UserUpsertWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-upsert-without-defined-organization-blog-posts-created.input';
import { UserWhereInput } from './user-where.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutDefinedOrganizationBlogPostsCreatedInput } from './user-update-to-one-with-where-without-defined-organization-blog-posts-created.input';

@InputType()
export class UserUpdateOneWithoutDefinedOrganizationBlogPostsCreatedNestedInput {

    @Field(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput)
    create?: UserCreateWithoutDefinedOrganizationBlogPostsCreatedInput;

    @Field(() => UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedOrganizationBlogPostsCreatedInput;

    @Field(() => UserUpsertWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:true})
    @Type(() => UserUpsertWithoutDefinedOrganizationBlogPostsCreatedInput)
    upsert?: UserUpsertWithoutDefinedOrganizationBlogPostsCreatedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    disconnect?: UserWhereInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    delete?: UserWhereInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutDefinedOrganizationBlogPostsCreatedInput)
    update?: UserUpdateToOneWithWhereWithoutDefinedOrganizationBlogPostsCreatedInput;
}
