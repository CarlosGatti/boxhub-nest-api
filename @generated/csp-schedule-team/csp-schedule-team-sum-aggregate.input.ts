import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleTeamSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    sortOrder?: true;
}
