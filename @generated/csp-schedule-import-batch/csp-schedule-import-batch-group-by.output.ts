import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleImportBatchCountAggregate } from './csp-schedule-import-batch-count-aggregate.output';
import { CspScheduleImportBatchMinAggregate } from './csp-schedule-import-batch-min-aggregate.output';
import { CspScheduleImportBatchMaxAggregate } from './csp-schedule-import-batch-max-aggregate.output';

@ObjectType()
export class CspScheduleImportBatchGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    fileSha256!: string;

    @Field(() => String, {nullable:false})
    status!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    report?: any;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:true})
    appliedAt?: Date | string;

    @Field(() => CspScheduleImportBatchCountAggregate, {nullable:true})
    _count?: CspScheduleImportBatchCountAggregate;

    @Field(() => CspScheduleImportBatchMinAggregate, {nullable:true})
    _min?: CspScheduleImportBatchMinAggregate;

    @Field(() => CspScheduleImportBatchMaxAggregate, {nullable:true})
    _max?: CspScheduleImportBatchMaxAggregate;
}
