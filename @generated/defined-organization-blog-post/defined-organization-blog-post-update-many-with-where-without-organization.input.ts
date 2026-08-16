import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostScalarWhereInput } from './defined-organization-blog-post-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostUpdateManyMutationInput } from './defined-organization-blog-post-update-many-mutation.input';

@InputType()
export class DefinedOrganizationBlogPostUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedOrganizationBlogPostScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostScalarWhereInput)
    where!: DefinedOrganizationBlogPostScalarWhereInput;

    @Field(() => DefinedOrganizationBlogPostUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostUpdateManyMutationInput)
    data!: DefinedOrganizationBlogPostUpdateManyMutationInput;
}
