import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateUpdateWithoutOrganizationInput } from './defined-integration-o-auth-state-update-without-organization.input';
import { DefinedIntegrationOAuthStateCreateWithoutOrganizationInput } from './defined-integration-o-auth-state-create-without-organization.input';

@InputType()
export class DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedIntegrationOAuthStateWhereUniqueInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>;

    @Field(() => DefinedIntegrationOAuthStateUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateUpdateWithoutOrganizationInput)
    update!: DefinedIntegrationOAuthStateUpdateWithoutOrganizationInput;

    @Field(() => DefinedIntegrationOAuthStateCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateCreateWithoutOrganizationInput)
    create!: DefinedIntegrationOAuthStateCreateWithoutOrganizationInput;
}
