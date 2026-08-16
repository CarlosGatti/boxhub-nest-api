import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateManyInput } from './defined-organization-blog-post-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationBlogPostArgs {

    @Field(() => [DefinedOrganizationBlogPostCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationBlogPostCreateManyInput)
    data!: Array<DefinedOrganizationBlogPostCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
