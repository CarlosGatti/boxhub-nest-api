import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchWhereInput } from './csp-schedule-import-batch-where.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchOrderByWithAggregationInput } from './csp-schedule-import-batch-order-by-with-aggregation.input';
import { CspScheduleImportBatchScalarFieldEnum } from './csp-schedule-import-batch-scalar-field.enum';
import { CspScheduleImportBatchScalarWhereWithAggregatesInput } from './csp-schedule-import-batch-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleImportBatchCountAggregateInput } from './csp-schedule-import-batch-count-aggregate.input';
import { CspScheduleImportBatchMinAggregateInput } from './csp-schedule-import-batch-min-aggregate.input';
import { CspScheduleImportBatchMaxAggregateInput } from './csp-schedule-import-batch-max-aggregate.input';

@ArgsType()
export class CspScheduleImportBatchGroupByArgs {

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    @Type(() => CspScheduleImportBatchWhereInput)
    where?: CspScheduleImportBatchWhereInput;

    @Field(() => [CspScheduleImportBatchOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspScheduleImportBatchOrderByWithAggregationInput>;

    @Field(() => [CspScheduleImportBatchScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspScheduleImportBatchScalarFieldEnum>;

    @Field(() => CspScheduleImportBatchScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspScheduleImportBatchScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleImportBatchCountAggregateInput, {nullable:true})
    _count?: CspScheduleImportBatchCountAggregateInput;

    @Field(() => CspScheduleImportBatchMinAggregateInput, {nullable:true})
    _min?: CspScheduleImportBatchMinAggregateInput;

    @Field(() => CspScheduleImportBatchMaxAggregateInput, {nullable:true})
    _max?: CspScheduleImportBatchMaxAggregateInput;
}
