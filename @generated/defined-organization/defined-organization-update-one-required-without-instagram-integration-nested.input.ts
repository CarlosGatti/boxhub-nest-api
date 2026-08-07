import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutInstagramIntegrationInput } from './defined-organization-create-without-instagram-integration.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput } from './defined-organization-create-or-connect-without-instagram-integration.input';
import { DefinedOrganizationUpsertWithoutInstagramIntegrationInput } from './defined-organization-upsert-without-instagram-integration.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutInstagramIntegrationInput } from './defined-organization-update-to-one-with-where-without-instagram-integration.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutInstagramIntegrationNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutInstagramIntegrationInput)
    create?: DefinedOrganizationCreateWithoutInstagramIntegrationInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutInstagramIntegrationInput;

    @Field(() => DefinedOrganizationUpsertWithoutInstagramIntegrationInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutInstagramIntegrationInput)
    upsert?: DefinedOrganizationUpsertWithoutInstagramIntegrationInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutInstagramIntegrationInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutInstagramIntegrationInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutInstagramIntegrationInput;
}
