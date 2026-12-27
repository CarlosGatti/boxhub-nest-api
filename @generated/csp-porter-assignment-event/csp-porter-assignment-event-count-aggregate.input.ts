import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterAssignmentEventCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    assignmentId?: true;

    @Field(() => Boolean, {nullable:true})
    eventType?: true;

    @Field(() => Boolean, {nullable:true})
    previousStatus?: true;

    @Field(() => Boolean, {nullable:true})
    newStatus?: true;

    @Field(() => Boolean, {nullable:true})
    actorUserId?: true;

    @Field(() => Boolean, {nullable:true})
    occurredAt?: true;

    @Field(() => Boolean, {nullable:true})
    reason?: true;

    @Field(() => Boolean, {nullable:true})
    administrativeNote?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
