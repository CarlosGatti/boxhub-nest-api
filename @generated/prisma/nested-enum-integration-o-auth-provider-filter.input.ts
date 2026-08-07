import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from './integration-o-auth-provider.enum';

@InputType()
export class NestedEnumIntegrationOAuthProviderFilter {

    @Field(() => IntegrationOAuthProvider, {nullable:true})
    equals?: keyof typeof IntegrationOAuthProvider;

    @Field(() => [IntegrationOAuthProvider], {nullable:true})
    in?: Array<keyof typeof IntegrationOAuthProvider>;

    @Field(() => [IntegrationOAuthProvider], {nullable:true})
    notIn?: Array<keyof typeof IntegrationOAuthProvider>;

    @Field(() => NestedEnumIntegrationOAuthProviderFilter, {nullable:true})
    not?: NestedEnumIntegrationOAuthProviderFilter;
}
