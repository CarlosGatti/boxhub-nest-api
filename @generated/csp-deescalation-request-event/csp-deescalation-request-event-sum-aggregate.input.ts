import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspDeescalationRequestEventSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    actorUserId?: true;
}
