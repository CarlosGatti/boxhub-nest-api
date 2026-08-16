import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostUpdateWithoutCreatedByInput } from './defined-organization-blog-post-update-without-created-by.input';

@InputType()
export class DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutCreatedByInput {

    @Field(() => DefinedOrganizationBlogPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationBlogPostUpdateWithoutCreatedByInput, {nullable:false})
    @Type(() => DefinedOrganizationBlogPostUpdateWithoutCreatedByInput)
    data!: DefinedOrganizationBlogPostUpdateWithoutCreatedByInput;
}
