import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from './defined-organization-blog-post-status.enum';

@InputType()
export class NestedEnumDefinedOrganizationBlogPostStatusFilter {

    @Field(() => DefinedOrganizationBlogPostStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationBlogPostStatus;

    @Field(() => [DefinedOrganizationBlogPostStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationBlogPostStatus>;

    @Field(() => [DefinedOrganizationBlogPostStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationBlogPostStatus>;

    @Field(() => NestedEnumDefinedOrganizationBlogPostStatusFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationBlogPostStatusFilter;
}
