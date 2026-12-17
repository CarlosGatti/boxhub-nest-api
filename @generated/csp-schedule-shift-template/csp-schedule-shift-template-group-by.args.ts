import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateOrderByWithAggregationInput } from './csp-schedule-shift-template-order-by-with-aggregation.input';
import { CspScheduleShiftTemplateScalarFieldEnum } from './csp-schedule-shift-template-scalar-field.enum';
import { CspScheduleShiftTemplateScalarWhereWithAggregatesInput } from './csp-schedule-shift-template-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCountAggregateInput } from './csp-schedule-shift-template-count-aggregate.input';
import { CspScheduleShiftTemplateAvgAggregateInput } from './csp-schedule-shift-template-avg-aggregate.input';
import { CspScheduleShiftTemplateSumAggregateInput } from './csp-schedule-shift-template-sum-aggregate.input';
import { CspScheduleShiftTemplateMinAggregateInput } from './csp-schedule-shift-template-min-aggregate.input';
import { CspScheduleShiftTemplateMaxAggregateInput } from './csp-schedule-shift-template-max-aggregate.input';

@ArgsType()
export class CspScheduleShiftTemplateGroupByArgs {

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;

    @Field(() => [CspScheduleShiftTemplateOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleShiftTemplateOrderByWithAggregationInput>;

    @Field(() => [CspScheduleShiftTemplateScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleShiftTemplateScalarFieldEnum>;

    @Field(() => CspScheduleShiftTemplateScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleShiftTemplateScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleShiftTemplateCountAggregateInput, {nullable:true})
    _count?: CspScheduleShiftTemplateCountAggregateInput;

    @Field(() => CspScheduleShiftTemplateAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleShiftTemplateAvgAggregateInput;

    @Field(() => CspScheduleShiftTemplateSumAggregateInput, {nullable:true})
    _sum?: CspScheduleShiftTemplateSumAggregateInput;

    @Field(() => CspScheduleShiftTemplateMinAggregateInput, {nullable:true})
    _min?: CspScheduleShiftTemplateMinAggregateInput;

    @Field(() => CspScheduleShiftTemplateMaxAggregateInput, {nullable:true})
    _max?: CspScheduleShiftTemplateMaxAggregateInput;
}
