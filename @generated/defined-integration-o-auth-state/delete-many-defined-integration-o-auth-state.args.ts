import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateWhereInput } from './defined-integration-o-auth-state-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedIntegrationOAuthStateArgs {

    @Field(() => DefinedIntegrationOAuthStateWhereInput, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereInput)
    where?: DefinedIntegrationOAuthStateWhereInput;
}
