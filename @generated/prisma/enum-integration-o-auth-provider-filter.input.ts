import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from './integration-o-auth-provider.enum';
import { NestedEnumIntegrationOAuthProviderFilter } from './nested-enum-integration-o-auth-provider-filter.input';

@InputType()
export class EnumIntegrationOAuthProviderFilter {

    @Field(() => IntegrationOAuthProvider, {nullable:true})
    equals?: keyof typeof IntegrationOAuthProvider;

    @Field(() => [IntegrationOAuthProvider], {nullable:true})
    in?: Array<keyof typeof IntegrationOAuthProvider>;

    @Field(() => [IntegrationOAuthProvider], {nullable:true})
    notIn?: Array<keyof typeof IntegrationOAuthProvider>;

    @Field(() => NestedEnumIntegrationOAuthProviderFilter, {nullable:true})
    not?: NestedEnumIntegrationOAuthProviderFilter;
}
