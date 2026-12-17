import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceOrderByWithAggregationInput } from './csp-schedule-absence-order-by-with-aggregation.input';
import { CspScheduleAbsenceScalarFieldEnum } from './csp-schedule-absence-scalar-field.enum';
import { CspScheduleAbsenceScalarWhereWithAggregatesInput } from './csp-schedule-absence-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAbsenceCountAggregateInput } from './csp-schedule-absence-count-aggregate.input';
import { CspScheduleAbsenceMinAggregateInput } from './csp-schedule-absence-min-aggregate.input';
import { CspScheduleAbsenceMaxAggregateInput } from './csp-schedule-absence-max-aggregate.input';

@ArgsType()
export class CspScheduleAbsenceGroupByArgs {

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereInput)
    where?: CspScheduleAbsenceWhereInput;

    @Field(() => [CspScheduleAbsenceOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleAbsenceOrderByWithAggregationInput>;

    @Field(() => [CspScheduleAbsenceScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleAbsenceScalarFieldEnum>;

    @Field(() => CspScheduleAbsenceScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleAbsenceScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleAbsenceCountAggregateInput, {nullable:true})
    _count?: CspScheduleAbsenceCountAggregateInput;

    @Field(() => CspScheduleAbsenceMinAggregateInput, {nullable:true})
    _min?: CspScheduleAbsenceMinAggregateInput;

    @Field(() => CspScheduleAbsenceMaxAggregateInput, {nullable:true})
    _max?: CspScheduleAbsenceMaxAggregateInput;
}
