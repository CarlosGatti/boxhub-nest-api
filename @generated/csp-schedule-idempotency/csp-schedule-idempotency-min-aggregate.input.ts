import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleIdempotencyMinAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    unitId?: true;

    @Field(() => Boolean, {nullable:true})
    key?: true;

    @Field(() => Boolean, {nullable:true})
    revisionId?: true;

    @Field(() => Boolean, {nullable:true})
    operation?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;
}
