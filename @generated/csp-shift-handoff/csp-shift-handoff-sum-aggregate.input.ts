import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspShiftHandoffSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    acknowledgedByUserId?: true;
}
