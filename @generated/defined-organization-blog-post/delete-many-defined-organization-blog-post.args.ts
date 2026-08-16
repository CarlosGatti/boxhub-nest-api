import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostWhereInput } from './defined-organization-blog-post-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationBlogPostArgs {

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereInput)
    where?: DefinedOrganizationBlogPostWhereInput;
}
