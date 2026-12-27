import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspAccountabilitySnapshotSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    onGround?: true;

    @Field(() => Boolean, {nullable:true})
    offGround?: true;

    @Field(() => Boolean, {nullable:true})
    headcount?: true;

    @Field(() => Boolean, {nullable:true})
    unverifiedCount?: true;

    @Field(() => Boolean, {nullable:true})
    reconciliationRequired?: true;
}
