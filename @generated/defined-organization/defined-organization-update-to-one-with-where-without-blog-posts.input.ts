import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutBlogPostsInput } from './defined-organization-update-without-blog-posts.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutBlogPostsInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutBlogPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutBlogPostsInput)
    data!: DefinedOrganizationUpdateWithoutBlogPostsInput;
}
