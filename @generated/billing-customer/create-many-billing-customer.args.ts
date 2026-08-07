import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingCustomerCreateManyInput } from './billing-customer-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyBillingCustomerArgs {

    @Field(() => [BillingCustomerCreateManyInput], {nullable:false})
    @Type(() => BillingCustomerCreateManyInput)
    data!: Array<BillingCustomerCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
