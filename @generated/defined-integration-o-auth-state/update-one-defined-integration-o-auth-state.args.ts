import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateUpdateInput } from './defined-integration-o-auth-state-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';

@ArgsType()
export class UpdateOneDefinedIntegrationOAuthStateArgs {

    @Field(() => DefinedIntegrationOAuthStateUpdateInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateUpdateInput)
    data!: DefinedIntegrationOAuthStateUpdateInput;

    @Field(() => DefinedIntegrationOAuthStateWhereUniqueInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>;
}
