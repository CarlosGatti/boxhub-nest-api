import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';

@InputType()
export class CspScheduleMonthRelationFilter {

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    is?: CspScheduleMonthWhereInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    isNot?: CspScheduleMonthWhereInput;
}
