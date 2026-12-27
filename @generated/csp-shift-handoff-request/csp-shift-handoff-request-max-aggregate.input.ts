import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspShiftHandoffRequestMaxAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    handoffId?: true;

    @Field(() => Boolean, {nullable:true})
    requestId?: true;
}
