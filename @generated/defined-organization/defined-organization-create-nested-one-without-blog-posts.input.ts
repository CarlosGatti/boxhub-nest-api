import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutBlogPostsInput } from './defined-organization-create-without-blog-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutBlogPostsInput } from './defined-organization-create-or-connect-without-blog-posts.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutBlogPostsInput {

    @Field(() => DefinedOrganizationCreateWithoutBlogPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutBlogPostsInput)
    create?: DefinedOrganizationCreateWithoutBlogPostsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutBlogPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutBlogPostsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutBlogPostsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
