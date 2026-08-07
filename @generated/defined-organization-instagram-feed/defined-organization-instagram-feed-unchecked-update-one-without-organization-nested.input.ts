import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput } from './defined-organization-instagram-feed-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput } from './defined-organization-instagram-feed-create-or-connect-without-organization.input';
import { DefinedOrganizationInstagramFeedUpsertWithoutOrganizationInput } from './defined-organization-instagram-feed-upsert-without-organization.input';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';
import { DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutOrganizationInput } from './defined-organization-instagram-feed-update-to-one-with-where-without-organization.input';

@InputType()
export class DefinedOrganizationInstagramFeedUncheckedUpdateOneWithoutOrganizationNestedInput {

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput)
    create?: DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedUpsertWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedUpsertWithoutOrganizationInput)
    upsert?: DefinedOrganizationInstagramFeedUpsertWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    disconnect?: DefinedOrganizationInstagramFeedWhereInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    delete?: DefinedOrganizationInstagramFeedWhereInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutOrganizationInput)
    update?: DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutOrganizationInput;
}
