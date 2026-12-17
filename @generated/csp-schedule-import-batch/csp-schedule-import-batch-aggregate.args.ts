import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchWhereInput } from './csp-schedule-import-batch-where.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchOrderByWithRelationInput } from './csp-schedule-import-batch-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleImportBatchCountAggregateInput } from './csp-schedule-import-batch-count-aggregate.input';
import { CspScheduleImportBatchMinAggregateInput } from './csp-schedule-import-batch-min-aggregate.input';
import { CspScheduleImportBatchMaxAggregateInput } from './csp-schedule-import-batch-max-aggregate.input';

@ArgsType()
export class CspScheduleImportBatchAggregateArgs {

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    @Type(() => CspScheduleImportBatchWhereInput)
    where?: CspScheduleImportBatchWhereInput;

    @Field(() => [CspScheduleImportBatchOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleImportBatchOrderByWithRelationInput>;

    @Field(() => CspScheduleImportBatchWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>;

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
