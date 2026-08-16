import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostWhereInput } from './defined-organization-blog-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostOrderByWithRelationInput } from './defined-organization-blog-post-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostScalarFieldEnum } from './defined-organization-blog-post-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationBlogPostOrThrowArgs {

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereInput)
    where?: DefinedOrganizationBlogPostWhereInput;

    @Field(() => [DefinedOrganizationBlogPostOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationBlogPostOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationBlogPostWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationBlogPostScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationBlogPostScalarFieldEnum>;
}
