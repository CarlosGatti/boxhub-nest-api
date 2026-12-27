import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspShiftHandoffRequestCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    handoffId?: true;

    @Field(() => Boolean, {nullable:true})
    requestId?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
