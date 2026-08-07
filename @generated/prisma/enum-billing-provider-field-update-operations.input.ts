import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingProvider } from './billing-provider.enum';

@InputType()
export class EnumBillingProviderFieldUpdateOperationsInput {

    @Field(() => BillingProvider, {nullable:true})
    set?: keyof typeof BillingProvider;
}
