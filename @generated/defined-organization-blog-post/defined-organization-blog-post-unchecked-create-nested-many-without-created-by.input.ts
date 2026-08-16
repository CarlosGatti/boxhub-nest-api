import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateWithoutCreatedByInput } from './defined-organization-blog-post-create-without-created-by.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput } from './defined-organization-blog-post-create-or-connect-without-created-by.input';
import { DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope } from './defined-organization-blog-post-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';

@InputType()
export class DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutCreatedByInput {

    @Field(() => [DefinedOrganizationBlogPostCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateWithoutCreatedByInput)
    create?: Array<DefinedOrganizationBlogPostCreateWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput>;

    @Field(() => DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope)
    createMany?: DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope;

    @Field(() => [DefinedOrganizationBlogPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>>;
}
