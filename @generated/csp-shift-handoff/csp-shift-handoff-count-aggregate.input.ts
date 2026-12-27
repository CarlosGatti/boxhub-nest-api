import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspShiftHandoffCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    facilityId?: true;

    @Field(() => Boolean, {nullable:true})
    fromShiftCode?: true;

    @Field(() => Boolean, {nullable:true})
    toShiftCode?: true;

    @Field(() => Boolean, {nullable:true})
    handoffAt?: true;

    @Field(() => Boolean, {nullable:true})
    acknowledgedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    acknowledgedAt?: true;

    @Field(() => Boolean, {nullable:true})
    note?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
