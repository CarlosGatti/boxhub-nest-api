import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedIntegrationOAuthStateWhereUniqueInput } from './defined-integration-o-auth-state-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateUpdateWithoutUserInput } from './defined-integration-o-auth-state-update-without-user.input';

@InputType()
export class DefinedIntegrationOAuthStateUpdateWithWhereUniqueWithoutUserInput {

    @Field(() => DefinedIntegrationOAuthStateWhereUniqueInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedIntegrationOAuthStateWhereUniqueInput, 'id' | 'token'>;

    @Field(() => DefinedIntegrationOAuthStateUpdateWithoutUserInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateUpdateWithoutUserInput)
    data!: DefinedIntegrationOAuthStateUpdateWithoutUserInput;
}
