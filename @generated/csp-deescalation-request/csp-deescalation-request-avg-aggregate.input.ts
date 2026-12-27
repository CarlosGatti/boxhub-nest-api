import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspDeescalationRequestAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    lockVersion?: true;

    @Field(() => Boolean, {nullable:true})
    requestedByUserId?: true;
}
