import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateInput } from './defined-organization-blog-post-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationBlogPostArgs {

    @Field(() => DefinedOrganizationBlogPostCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostCreateInput)
    data!: DefinedOrganizationBlogPostCreateInput;
}
