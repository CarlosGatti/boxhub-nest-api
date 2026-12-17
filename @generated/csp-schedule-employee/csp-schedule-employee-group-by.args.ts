import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeOrderByWithAggregationInput } from './csp-schedule-employee-order-by-with-aggregation.input';
import { CspScheduleEmployeeScalarFieldEnum } from './csp-schedule-employee-scalar-field.enum';
import { CspScheduleEmployeeScalarWhereWithAggregatesInput } from './csp-schedule-employee-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleEmployeeCountAggregateInput } from './csp-schedule-employee-count-aggregate.input';
import { CspScheduleEmployeeMinAggregateInput } from './csp-schedule-employee-min-aggregate.input';
import { CspScheduleEmployeeMaxAggregateInput } from './csp-schedule-employee-max-aggregate.input';

@ArgsType()
export class CspScheduleEmployeeGroupByArgs {

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    where?: CspScheduleEmployeeWhereInput;

    @Field(() => [CspScheduleEmployeeOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleEmployeeOrderByWithAggregationInput>;

    @Field(() => [CspScheduleEmployeeScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleEmployeeScalarFieldEnum>;

    @Field(() => CspScheduleEmployeeScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleEmployeeScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleEmployeeCountAggregateInput, {nullable:true})
    _count?: CspScheduleEmployeeCountAggregateInput;

    @Field(() => CspScheduleEmployeeMinAggregateInput, {nullable:true})
    _min?: CspScheduleEmployeeMinAggregateInput;

    @Field(() => CspScheduleEmployeeMaxAggregateInput, {nullable:true})
    _max?: CspScheduleEmployeeMaxAggregateInput;
}
