import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from './defined-organization-blog-post-status.enum';
import { NestedEnumDefinedOrganizationBlogPostStatusWithAggregatesFilter } from './nested-enum-defined-organization-blog-post-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDefinedOrganizationBlogPostStatusFilter } from './nested-enum-defined-organization-blog-post-status-filter.input';

@InputType()
export class EnumDefinedOrganizationBlogPostStatusWithAggregatesFilter {

    @Field(() => DefinedOrganizationBlogPostStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationBlogPostStatus;

    @Field(() => [DefinedOrganizationBlogPostStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationBlogPostStatus>;

    @Field(() => [DefinedOrganizationBlogPostStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationBlogPostStatus>;

    @Field(() => NestedEnumDefinedOrganizationBlogPostStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationBlogPostStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDefinedOrganizationBlogPostStatusFilter, {nullable:true})
    _min?: NestedEnumDefinedOrganizationBlogPostStatusFilter;

    @Field(() => NestedEnumDefinedOrganizationBlogPostStatusFilter, {nullable:true})
    _max?: NestedEnumDefinedOrganizationBlogPostStatusFilter;
}
