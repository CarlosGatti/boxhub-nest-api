import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterPositionAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    maxActiveAssignments?: true;
}
