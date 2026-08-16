import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostUpdateInput } from './defined-organization-blog-post-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationBlogPostArgs {

    @Field(() => DefinedOrganizationBlogPostUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostUpdateInput)
    data!: DefinedOrganizationBlogPostUpdateInput;

    @Field(() => DefinedOrganizationBlogPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>;
}
