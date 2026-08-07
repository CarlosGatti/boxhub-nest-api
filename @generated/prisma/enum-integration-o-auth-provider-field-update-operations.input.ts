import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from './integration-o-auth-provider.enum';

@InputType()
export class EnumIntegrationOAuthProviderFieldUpdateOperationsInput {

    @Field(() => IntegrationOAuthProvider, {nullable:true})
    set?: keyof typeof IntegrationOAuthProvider;
}
