import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleShiftTemplateAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    sortOrder?: true;
}
