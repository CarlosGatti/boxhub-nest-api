import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostCreateWithoutCreatedByInput } from './defined-organization-blog-post-create-without-created-by.input';

@InputType()
export class DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput {

    @Field(() => DefinedOrganizationBlogPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationBlogPostCreateWithoutCreatedByInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostCreateWithoutCreatedByInput)
    create!: DefinedOrganizationBlogPostCreateWithoutCreatedByInput;
}
