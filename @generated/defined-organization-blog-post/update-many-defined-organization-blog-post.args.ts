import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostUpdateManyMutationInput } from './defined-organization-blog-post-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostWhereInput } from './defined-organization-blog-post-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationBlogPostArgs {

    @Field(() => DefinedOrganizationBlogPostUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostUpdateManyMutationInput)
    data!: DefinedOrganizationBlogPostUpdateManyMutationInput;

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereInput)
    where?: DefinedOrganizationBlogPostWhereInput;
}
