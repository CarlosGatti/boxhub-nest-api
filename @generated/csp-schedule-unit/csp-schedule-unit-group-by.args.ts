import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitOrderByWithAggregationInput } from './csp-schedule-unit-order-by-with-aggregation.input';
import { CspScheduleUnitScalarFieldEnum } from './csp-schedule-unit-scalar-field.enum';
import { CspScheduleUnitScalarWhereWithAggregatesInput } from './csp-schedule-unit-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitCountAggregateInput } from './csp-schedule-unit-count-aggregate.input';
import { CspScheduleUnitMinAggregateInput } from './csp-schedule-unit-min-aggregate.input';
import { CspScheduleUnitMaxAggregateInput } from './csp-schedule-unit-max-aggregate.input';

@ArgsType()
export class CspScheduleUnitGroupByArgs {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => [CspScheduleUnitOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleUnitOrderByWithAggregationInput>;

    @Field(() => [CspScheduleUnitScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleUnitScalarFieldEnum>;

    @Field(() => CspScheduleUnitScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleUnitScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleUnitCountAggregateInput, {nullable:true})
    _count?: CspScheduleUnitCountAggregateInput;

    @Field(() => CspScheduleUnitMinAggregateInput, {nullable:true})
    _min?: CspScheduleUnitMinAggregateInput;

    @Field(() => CspScheduleUnitMaxAggregateInput, {nullable:true})
    _max?: CspScheduleUnitMaxAggregateInput;
}
