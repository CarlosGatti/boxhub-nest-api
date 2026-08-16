import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateWithoutOrganizationInput } from './defined-organization-blog-post-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput } from './defined-organization-blog-post-create-or-connect-without-organization.input';
import { DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope } from './defined-organization-blog-post-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';

@InputType()
export class DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedOrganizationBlogPostCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationBlogPostCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationBlogPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>>;
}
