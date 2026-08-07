import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateInput } from './defined-integration-o-auth-state-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedIntegrationOAuthStateArgs {

    @Field(() => DefinedIntegrationOAuthStateCreateInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateCreateInput)
    data!: DefinedIntegrationOAuthStateCreateInput;
}
