import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationWhereInput } from './csp-schedule-rotation-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationOrderByWithAggregationInput } from './csp-schedule-rotation-order-by-with-aggregation.input';
import { CspScheduleRotationScalarFieldEnum } from './csp-schedule-rotation-scalar-field.enum';
import { CspScheduleRotationScalarWhereWithAggregatesInput } from './csp-schedule-rotation-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleRotationCountAggregateInput } from './csp-schedule-rotation-count-aggregate.input';
import { CspScheduleRotationAvgAggregateInput } from './csp-schedule-rotation-avg-aggregate.input';
import { CspScheduleRotationSumAggregateInput } from './csp-schedule-rotation-sum-aggregate.input';
import { CspScheduleRotationMinAggregateInput } from './csp-schedule-rotation-min-aggregate.input';
import { CspScheduleRotationMaxAggregateInput } from './csp-schedule-rotation-max-aggregate.input';

@ArgsType()
export class CspScheduleRotationGroupByArgs {

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    @Type(() => CspScheduleRotationWhereInput)
    where?: CspScheduleRotationWhereInput;

    @Field(() => [CspScheduleRotationOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleRotationOrderByWithAggregationInput>;

    @Field(() => [CspScheduleRotationScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleRotationScalarFieldEnum>;

    @Field(() => CspScheduleRotationScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleRotationScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleRotationCountAggregateInput, {nullable:true})
    _count?: CspScheduleRotationCountAggregateInput;

    @Field(() => CspScheduleRotationAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleRotationAvgAggregateInput;

    @Field(() => CspScheduleRotationSumAggregateInput, {nullable:true})
    _sum?: CspScheduleRotationSumAggregateInput;

    @Field(() => CspScheduleRotationMinAggregateInput, {nullable:true})
    _min?: CspScheduleRotationMinAggregateInput;

    @Field(() => CspScheduleRotationMaxAggregateInput, {nullable:true})
    _max?: CspScheduleRotationMaxAggregateInput;
}
