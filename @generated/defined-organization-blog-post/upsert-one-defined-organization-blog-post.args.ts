import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostCreateInput } from './defined-organization-blog-post-create.input';
import { DefinedOrganizationBlogPostUpdateInput } from './defined-organization-blog-post-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationBlogPostArgs {

    @Field(() => DefinedOrganizationBlogPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationBlogPostCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostCreateInput)
    create!: DefinedOrganizationBlogPostCreateInput;

    @Field(() => DefinedOrganizationBlogPostUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostUpdateInput)
    update!: DefinedOrganizationBlogPostUpdateInput;
}
