import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { BillingPlanCreateManyAppInput } from './billing-plan-create-many-app.input';
import { Type } from 'class-transformer';

@InputType()
export class BillingPlanCreateManyAppInputEnvelope {

    @Field(() => [BillingPlanCreateManyAppInput], {nullable:false})
    @Type(() => BillingPlanCreateManyAppInput)
    data!: Array<BillingPlanCreateManyAppInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
