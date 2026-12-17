import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentOrderByWithAggregationInput } from './csp-schedule-assignment-order-by-with-aggregation.input';
import { CspScheduleAssignmentScalarFieldEnum } from './csp-schedule-assignment-scalar-field.enum';
import { CspScheduleAssignmentScalarWhereWithAggregatesInput } from './csp-schedule-assignment-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAssignmentCountAggregateInput } from './csp-schedule-assignment-count-aggregate.input';
import { CspScheduleAssignmentMinAggregateInput } from './csp-schedule-assignment-min-aggregate.input';
import { CspScheduleAssignmentMaxAggregateInput } from './csp-schedule-assignment-max-aggregate.input';

@ArgsType()
export class CspScheduleAssignmentGroupByArgs {

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;

    @Field(() => [CspScheduleAssignmentOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleAssignmentOrderByWithAggregationInput>;

    @Field(() => [CspScheduleAssignmentScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleAssignmentScalarFieldEnum>;

    @Field(() => CspScheduleAssignmentScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleAssignmentScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleAssignmentCountAggregateInput, {nullable:true})
    _count?: CspScheduleAssignmentCountAggregateInput;

    @Field(() => CspScheduleAssignmentMinAggregateInput, {nullable:true})
    _min?: CspScheduleAssignmentMinAggregateInput;

    @Field(() => CspScheduleAssignmentMaxAggregateInput, {nullable:true})
    _max?: CspScheduleAssignmentMaxAggregateInput;
}
