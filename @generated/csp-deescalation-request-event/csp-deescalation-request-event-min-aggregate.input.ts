import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspDeescalationRequestEventMinAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    requestId?: true;

    @Field(() => Boolean, {nullable:true})
    fromStatus?: true;

    @Field(() => Boolean, {nullable:true})
    toStatus?: true;

    @Field(() => Boolean, {nullable:true})
    actorUserId?: true;

    @Field(() => Boolean, {nullable:true})
    occurredAt?: true;

    @Field(() => Boolean, {nullable:true})
    note?: true;
}
