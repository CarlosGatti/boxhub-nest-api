import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateWithoutCreatedByInput } from './defined-organization-blog-post-create-without-created-by.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput } from './defined-organization-blog-post-create-or-connect-without-created-by.input';
import { DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutCreatedByInput } from './defined-organization-blog-post-upsert-with-where-unique-without-created-by.input';
import { DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope } from './defined-organization-blog-post-create-many-created-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutCreatedByInput } from './defined-organization-blog-post-update-with-where-unique-without-created-by.input';
import { DefinedOrganizationBlogPostUpdateManyWithWhereWithoutCreatedByInput } from './defined-organization-blog-post-update-many-with-where-without-created-by.input';
import { DefinedOrganizationBlogPostScalarWhereInput } from './defined-organization-blog-post-scalar-where.input';

@InputType()
export class DefinedOrganizationBlogPostUncheckedUpdateManyWithoutCreatedByNestedInput {

    @Field(() => [DefinedOrganizationBlogPostCreateWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateWithoutCreatedByInput)
    create?: Array<DefinedOrganizationBlogPostCreateWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput)
    connectOrCreate?: Array<DefinedOrganizationBlogPostCreateOrConnectWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutCreatedByInput)
    upsert?: Array<DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope)
    createMany?: DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope;

    @Field(() => [DefinedOrganizationBlogPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationBlogPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationBlogPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationBlogPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>>;

    @Field(() => [DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutCreatedByInput)
    update?: Array<DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationBlogPostUpdateManyWithWhereWithoutCreatedByInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostUpdateManyWithWhereWithoutCreatedByInput)
    updateMany?: Array<DefinedOrganizationBlogPostUpdateManyWithWhereWithoutCreatedByInput>;

    @Field(() => [DefinedOrganizationBlogPostScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationBlogPostScalarWhereInput>;
}
