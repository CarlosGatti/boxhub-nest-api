import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleImportBatchCountAggregate } from './csp-schedule-import-batch-count-aggregate.output';
import { CspScheduleImportBatchMinAggregate } from './csp-schedule-import-batch-min-aggregate.output';
import { CspScheduleImportBatchMaxAggregate } from './csp-schedule-import-batch-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleImportBatch {

    @Field(() => CspScheduleImportBatchCountAggregate, {nullable:true})
    _count?: CspScheduleImportBatchCountAggregate;

    @Field(() => CspScheduleImportBatchMinAggregate, {nullable:true})
    _min?: CspScheduleImportBatchMinAggregate;

    @Field(() => CspScheduleImportBatchMaxAggregate, {nullable:true})
    _max?: CspScheduleImportBatchMaxAggregate;
}
