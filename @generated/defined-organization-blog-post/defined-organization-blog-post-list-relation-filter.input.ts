import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostWhereInput } from './defined-organization-blog-post-where.input';

@InputType()
export class DefinedOrganizationBlogPostListRelationFilter {

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    every?: DefinedOrganizationBlogPostWhereInput;

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    some?: DefinedOrganizationBlogPostWhereInput;

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    none?: DefinedOrganizationBlogPostWhereInput;
}
