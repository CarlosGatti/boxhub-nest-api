import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterPositionSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    maxActiveAssignments?: true;
}
