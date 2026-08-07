import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateWithoutUserInput } from './defined-integration-o-auth-state-create-without-user.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput } from './defined-integration-o-auth-state-create-or-connect-without-user.input';
import { DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutUserInput } from './defined-integration-o-auth-state-upsert-with-where-unique-without-user.input';
import { DefinedIntegrationOAuthStateCreateManyUserInputEnvelope } from './defined-integration-o-auth-state-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';
import { DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutUserInput } from './defined-integration-o-auth-state-update-with-where-unique-without-user.input';
import { DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutUserInput } from './defined-integration-o-auth-state-update-many-with-where-without-user.input';
import { DefinedIntegrationOAuthStateScalarWhereInput } from './defined-integration-o-auth-state-scalar-where.input';

@InputType()
export class DefinedIntegrationOAuthStateUncheckedUpdateManyWithoutUserNestedInput {

    @Field(() => [DefinedIntegrationOAuthStateCreateWithoutUserInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateWithoutUserInput)
    create?: Array<DefinedIntegrationOAuthStateCreateWithoutUserInput>;

    @Field(() => [DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<DefinedIntegrationOAuthStateCreateOrConnectWithoutUserInput>;

    @Field(() => [DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutUserInput)
    upsert?: Array<DefinedIntegrationOAuthStateUpsertWithWhereUniqueWithoutUserInput>;

    @Field(() => DefinedIntegrationOAuthStateCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateCreateManyUserInputEnvelope)
    createMany?: DefinedIntegrationOAuthStateCreateManyUserInputEnvelope;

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

    @Field(() => [DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutUserInput)
    update?: Array<DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutUserInput>;

    @Field(() => [DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutUserInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutUserInput)
    updateMany?: Array<DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutUserInput>;

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereInput], {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateScalarWhereInput)
    deleteMany?: Array<DefinedIntegrationOAuthStateScalarWhereInput>;
}
