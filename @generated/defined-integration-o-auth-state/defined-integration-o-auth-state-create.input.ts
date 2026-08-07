import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from '../prisma/integration-o-auth-provider.enum';
import { DefinedOrganizationCreateNestedOneWithoutIntegrationOAuthStatesInput } from '../defined-organization/defined-organization-create-nested-one-without-integration-o-auth-states.input';
import { UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput } from '../user/user-create-nested-one-without-defined-integration-o-auth-states.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedIntegrationOAuthStateCreateInput {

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

    @Field(() => DefinedOrganizationCreateNestedOneWithoutIntegrationOAuthStatesInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutIntegrationOAuthStatesInput;

    @Field(() => UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput)
    user!: UserCreateNestedOneWithoutDefinedIntegrationOAuthStatesInput;
}
