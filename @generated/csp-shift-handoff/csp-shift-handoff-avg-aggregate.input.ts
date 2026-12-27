import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspShiftHandoffAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    acknowledgedByUserId?: true;
}
