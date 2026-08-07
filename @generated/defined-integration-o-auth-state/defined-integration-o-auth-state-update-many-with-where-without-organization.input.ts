import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateScalarWhereInput } from './defined-integration-o-auth-state-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateUpdateManyMutationInput } from './defined-integration-o-auth-state-update-many-mutation.input';

@InputType()
export class DefinedIntegrationOAuthStateUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedIntegrationOAuthStateScalarWhereInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateScalarWhereInput)
    where!: DefinedIntegrationOAuthStateScalarWhereInput;

    @Field(() => DefinedIntegrationOAuthStateUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateUpdateManyMutationInput)
    data!: DefinedIntegrationOAuthStateUpdateManyMutationInput;
}
