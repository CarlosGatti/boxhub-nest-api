import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateWithoutOrganizationInput } from './defined-integration-o-auth-state-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput } from './defined-integration-o-auth-state-create-or-connect-without-organization.input';
import { DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-integration-o-auth-state-upsert-with-where-unique-without-organization.input';
import { DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope } from './defined-integration-o-auth-state-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';
import { DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-integration-o-auth-state-update-with-where-unique-without-organization.input';
import { DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutOrganizationInput } from './defined-integration-o-auth-state-update-many-with-where-without-organization.input';
import { DefinedIntegrationOAuthStateScalarWhereInput } from './defined-integration-o-auth-state-scalar-where.input';

@InputType()
export class DefinedIntegrationOAuthStateUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedIntegrationOAuthStateCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateWithoutOrganizationInput)
    create?: Array<DefinedIntegrationOAuthStateCreateWithoutOrganizationInput>;

    @Field(() => [DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedIntegrationOAuthStateCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope)
    createMany?: DefinedIntegrationOAuthStateCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedIntegrationOAuthStateWhereUniqueInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DefinedIntegrationOAuthStateWhereUniqueInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DefinedIntegrationOAuthStateWhereUniqueInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DefinedIntegrationOAuthStateWhereUniqueInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>>;

    @Field(() => [DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateScalarWhereInput)
    deleteMany?: Array<DefinedIntegrationOAuthStateScalarWhereInput>;
}
