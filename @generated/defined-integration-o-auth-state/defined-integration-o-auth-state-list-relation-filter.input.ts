import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateWhereInput } from './defined-integration-o-auth-state-where.input';

@InputType()
export class DefinedIntegrationOAuthStateListRelationFilter {

    @Field(() => DefinedIntegrationOAuthStateWhereInput, {nullable:true})
    every?: DefinedIntegrationOAuthStateWhereInput;

    @Field(() => DefinedIntegrationOAuthStateWhereInput, {nullable:true})
    some?: DefinedIntegrationOAuthStateWhereInput;

    @Field(() => DefinedIntegrationOAuthStateWhereInput, {nullable:true})
    none?: DefinedIntegrationOAuthStateWhereInput;
}
