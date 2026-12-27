import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterAssignmentAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    lockVersion?: true;

    @Field(() => Boolean, {nullable:true})
    assignedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    endedByUserId?: true;
}
