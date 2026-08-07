import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { BillingPlanCreateManyInput } from './billing-plan-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyBillingPlanArgs {

    @Field(() => [BillingPlanCreateManyInput], {nullable:false})
    @Type(() => BillingPlanCreateManyInput)
    data!: Array<BillingPlanCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
