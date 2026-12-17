import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberOrderByWithAggregationInput } from './csp-schedule-unit-member-order-by-with-aggregation.input';
import { CspScheduleUnitMemberScalarFieldEnum } from './csp-schedule-unit-member-scalar-field.enum';
import { CspScheduleUnitMemberScalarWhereWithAggregatesInput } from './csp-schedule-unit-member-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitMemberCountAggregateInput } from './csp-schedule-unit-member-count-aggregate.input';
import { CspScheduleUnitMemberAvgAggregateInput } from './csp-schedule-unit-member-avg-aggregate.input';
import { CspScheduleUnitMemberSumAggregateInput } from './csp-schedule-unit-member-sum-aggregate.input';
import { CspScheduleUnitMemberMinAggregateInput } from './csp-schedule-unit-member-min-aggregate.input';
import { CspScheduleUnitMemberMaxAggregateInput } from './csp-schedule-unit-member-max-aggregate.input';

@ArgsType()
export class CspScheduleUnitMemberGroupByArgs {

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    where?: CspScheduleUnitMemberWhereInput;

    @Field(() => [CspScheduleUnitMemberOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleUnitMemberOrderByWithAggregationInput>;

    @Field(() => [CspScheduleUnitMemberScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleUnitMemberScalarFieldEnum>;

    @Field(() => CspScheduleUnitMemberScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleUnitMemberScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleUnitMemberCountAggregateInput, {nullable:true})
    _count?: CspScheduleUnitMemberCountAggregateInput;

    @Field(() => CspScheduleUnitMemberAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleUnitMemberAvgAggregateInput;

    @Field(() => CspScheduleUnitMemberSumAggregateInput, {nullable:true})
    _sum?: CspScheduleUnitMemberSumAggregateInput;

    @Field(() => CspScheduleUnitMemberMinAggregateInput, {nullable:true})
    _min?: CspScheduleUnitMemberMinAggregateInput;

    @Field(() => CspScheduleUnitMemberMaxAggregateInput, {nullable:true})
    _max?: CspScheduleUnitMemberMaxAggregateInput;
}
