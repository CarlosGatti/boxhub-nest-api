import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput } from './defined-organization-instagram-feed-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput } from './defined-organization-instagram-feed-create-or-connect-without-organization.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';

@InputType()
export class DefinedOrganizationInstagramFeedUncheckedCreateNestedOneWithoutOrganizationInput {

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput)
    create?: DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: DefinedOrganizationInstagramFeedCreateOrConnectWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;
}
