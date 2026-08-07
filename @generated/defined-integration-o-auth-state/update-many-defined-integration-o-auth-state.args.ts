import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateUpdateManyMutationInput } from './defined-integration-o-auth-state-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateWhereInput } from './defined-integration-o-auth-state-where.input';

@ArgsType()
export class UpdateManyDefinedIntegrationOAuthStateArgs {

    @Field(() => DefinedIntegrationOAuthStateUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateUpdateManyMutationInput)
    data!: DefinedIntegrationOAuthStateUpdateManyMutationInput;

    @Field(() => DefinedIntegrationOAuthStateWhereInput, {nullable:true})
    @Type(() => DefinedIntegrationOAuthStateWhereInput)
    where?: DefinedIntegrationOAuthStateWhereInput;
}
