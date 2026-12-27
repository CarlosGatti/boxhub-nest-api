import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspAccountabilitySnapshotMaxAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    facilityId?: true;

    @Field(() => Boolean, {nullable:true})
    capturedAt?: true;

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

    @Field(() => Boolean, {nullable:true})
    source?: true;
}
