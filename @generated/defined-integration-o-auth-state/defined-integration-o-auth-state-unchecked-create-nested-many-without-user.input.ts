import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateWithoutUserInput } from './defined-integration-o-auth-state-create-without-user.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput } from './defined-integration-o-auth-state-create-or-connect-without-user.input';
import { DefinedIntegrationOAuthStateCreateManyUserInputEnvelope } from './defined-integration-o-auth-state-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';

@InputType()
export class DefinedIntegrationOAuthStateUncheckedCreateNestedManyWithoutUserInput {

    @Field(() => [DefinedIntegrationOAuthStateCreateWithoutUserInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateWithoutUserInput)
    create?: Array<DefinedIntegrationOAuthStateCreateWithoutUserInput>;

    @Field(() => [DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput>;

    @Field(() => DefinedIntegrationOAuthStateCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateManyUserInputEnvelope)
    createMany?: DefinedIntegrationOAuthStateCreateManyUserInputEnvelope;

    @Field(() => [DefinedIntegrationOAuthStateWhereUniqueInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>>;
}
