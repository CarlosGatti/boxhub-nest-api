import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateWithoutOrganizationInput } from './defined-integration-o-auth-state-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput } from './defined-integration-o-auth-state-create-or-connect-without-organization.input';
import { DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope } from './defined-integration-o-auth-state-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';

@InputType()
export class DefinedIntegrationOAuthStateUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedIntegrationOAuthStateCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateWithoutOrganizationInput)
    create?: Array<DefinedIntegrationOAuthStateCreateWithoutOrganizationInput>;

    @Field(() => [DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope)
    createMany?: DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedIntegrationOAuthStateWhereUniqueInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>>;
}
