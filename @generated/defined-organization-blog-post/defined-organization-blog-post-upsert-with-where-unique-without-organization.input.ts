import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostUpdateWithoutOrganizationInput } from './defined-organization-blog-post-update-without-organization.input';
import { DefinedOrganizationBlogPostCreateWithoutOrganizationInput } from './defined-organization-blog-post-create-without-organization.input';

@InputType()
export class DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationBlogPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationBlogPostUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostUpdateWithoutOrganizationInput)
    update!: DefinedOrganizationBlogPostUpdateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationBlogPostCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostCreateWithoutOrganizationInput)
    create!: DefinedOrganizationBlogPostCreateWithoutOrganizationInput;
}
