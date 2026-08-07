import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutInstagramIntegrationInput } from './defined-organization-create-without-instagram-integration.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput } from './defined-organization-create-or-connect-without-instagram-integration.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutInstagramIntegrationInput {

    @Field(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput)
    create?: DefinedOrganizationCreateWithoutInstagramIntegrationInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
