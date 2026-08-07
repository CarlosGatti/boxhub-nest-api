import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from './integration-o-auth-provider.enum';
import { NestedEnumIntegrationOAuthProviderWithAggregatesFilter } from './nested-enum-integration-o-auth-provider-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumIntegrationOAuthProviderFilter } from './nested-enum-integration-o-auth-provider-filter.input';

@InputType()
export class EnumIntegrationOAuthProviderWithAggregatesFilter {

    @Field(() => IntegrationOAuthProvider, {nullable:true})
    equals?: keyof typeof IntegrationOAuthProvider;

    @Field(() => [IntegrationOAuthProvider], {nullable:true})
    in?: Array<keyof typeof IntegrationOAuthProvider>;

    @Field(() => [IntegrationOAuthProvider], {nullable:true})
    notIn?: Array<keyof typeof IntegrationOAuthProvider>;

    @Field(() => NestedEnumIntegrationOAuthProviderWithAggregatesFilter, {nullable:true})
    not?: NestedEnumIntegrationOAuthProviderWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumIntegrationOAuthProviderFilter, {nullable:true})
    _min?: NestedEnumIntegrationOAuthProviderFilter;

    @Field(() => NestedEnumIntegrationOAuthProviderFilter, {nullable:true})
    _max?: NestedEnumIntegrationOAuthProviderFilter;
}
