import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutBlogPostsInput } from './defined-organization-update-without-blog-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutBlogPostsInput } from './defined-organization-create-without-blog-posts.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutBlogPostsInput {

    @Field(() => DefinedOrganizationUpdateWithoutBlogPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutBlogPostsInput)
    update!: DefinedOrganizationUpdateWithoutBlogPostsInput;

    @Field(() => DefinedOrganizationCreateWithoutBlogPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutBlogPostsInput)
    create!: DefinedOrganizationCreateWithoutBlogPostsInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
