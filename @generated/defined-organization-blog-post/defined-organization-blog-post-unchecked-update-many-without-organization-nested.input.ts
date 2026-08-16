import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateWithoutOrganizationInput } from './defined-organization-blog-post-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput } from './defined-organization-blog-post-create-or-connect-without-organization.input';
import { DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-organization-blog-post-upsert-with-where-unique-without-organization.input';
import { DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope } from './defined-organization-blog-post-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-organization-blog-post-update-with-where-unique-without-organization.input';
import { DefinedOrganizationBlogPostUpdateManyWithWhereWithoutOrganizationInput } from './defined-organization-blog-post-update-many-with-where-without-organization.input';
import { DefinedOrganizationBlogPostScalarWhereInput } from './defined-organization-blog-post-scalar-where.input';

@InputType()
export class DefinedOrganizationBlogPostUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedOrganizationBlogPostCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationBlogPostCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationBlogPostCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedOrganizationBlogPostUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope;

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

    @Field(() => [DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedOrganizationBlogPostUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationBlogPostUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedOrganizationBlogPostUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationBlogPostScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationBlogPostScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationBlogPostScalarWhereInput>;
}
