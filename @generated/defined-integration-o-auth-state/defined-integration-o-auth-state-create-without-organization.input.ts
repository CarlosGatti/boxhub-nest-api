import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from '../prisma/integration-o-auth-provider.enum';
import { UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput } from '../user/user-create-nested-one-without-defined-integration-o-auth-states.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedIntegrationOAuthStateCreateWithoutOrganizationInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    token!: string;

    @Field(() => IntegrationOAuthProvider, {nullable:false})
    provider!: keyof typeof IntegrationOAuthProvider;

    @Field(() => Date, {nullable:false})
    expiresAt!: Date | string;

    @Field(() => Date, {nullable:true})
    consumedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput)
    user!: UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput;
}
