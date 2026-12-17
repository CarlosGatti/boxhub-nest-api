import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleShiftTemplateMinAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    unitId?: true;

    @Field(() => Boolean, {nullable:true})
    code?: true;

    @Field(() => Boolean, {nullable:true})
    label?: true;

    @Field(() => Boolean, {nullable:true})
    startTimeLocal?: true;

    @Field(() => Boolean, {nullable:true})
    endTimeLocal?: true;

    @Field(() => Boolean, {nullable:true})
    crossesMidnight?: true;

    @Field(() => Boolean, {nullable:true})
    sortOrder?: true;
}
