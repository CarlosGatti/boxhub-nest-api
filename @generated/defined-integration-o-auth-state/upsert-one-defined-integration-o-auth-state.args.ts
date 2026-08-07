import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateCreateInput } from './defined-integration-o-auth-state-create.input';
import { DefinedIntegrationOAuthStateUpdateInput } from './defined-integration-o-auth-state-update.input';

@ArgsType()
export class UpsertOneDefinedIntegrationOAuthStateArgs {

    @Field(() => DefinedIntegrationOAuthStateWhereUniqueInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>;

    @Field(() => DefinedIntegrationOAuthStateCreateInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateCreateInput)
    create!: DefinedIntegrationOAuthStateCreateInput;

    @Field(() => DefinedIntegrationOAuthStateUpdateInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateUpdateInput)
    update!: DefinedIntegrationOAuthStateUpdateInput;
}
