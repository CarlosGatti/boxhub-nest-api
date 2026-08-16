import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutBlogPostsInput } from './defined-organization-create-without-blog-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutBlogPostsInput } from './defined-organization-create-or-connect-without-blog-posts.input';
import { DefinedOrganizationUpsertWithoutBlogPostsInput } from './defined-organization-upsert-without-blog-posts.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutBlogPostsInput } from './defined-organization-update-to-one-with-where-without-blog-posts.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutBlogPostsNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutBlogPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutBlogPostsInput)
    create?: DefinedOrganizationCreateWithoutBlogPostsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutBlogPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutBlogPostsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutBlogPostsInput;

    @Field(() => DefinedOrganizationUpsertWithoutBlogPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutBlogPostsInput)
    upsert?: DefinedOrganizationUpsertWithoutBlogPostsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutBlogPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutBlogPostsInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutBlogPostsInput;
}
