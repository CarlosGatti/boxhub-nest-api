import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutBlogPostsInput } from './defined-organization-create-without-blog-posts.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutBlogPostsInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutBlogPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutBlogPostsInput)
    create!: DefinedOrganizationCreateWithoutBlogPostsInput;
}
