import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';

@InputType()
export class CspScheduleMonthListRelationFilter {

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    every?: CspScheduleMonthWhereInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    some?: CspScheduleMonthWhereInput;

    @Field(() => CspScheduleMonthWhereInput, {nullable:true})
    none?: CspScheduleMonthWhereInput;
}
