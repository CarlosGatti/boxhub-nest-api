import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCreateManyUserInput } from './defined-integration-o-auth-state-create-many-user.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedIntegrationOAuthStateCreateManyUserInputEnvelope {

    @Field(() => [DefinedIntegrationOAuthStateCreateManyUserInput], {nullable:false})
    @Type(() => DefinedIntegrationOAuthStateCreateManyUserInput)
    data!: Array<DefinedIntegrationOAuthStateCreateManyUserInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
