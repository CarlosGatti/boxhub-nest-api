import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditSnapshotCountAggregate } from './data-audit-snapshot-count-aggregate.output';
import { DataAuditSnapshotAvgAggregate } from './data-audit-snapshot-avg-aggregate.output';
import { DataAuditSnapshotSumAggregate } from './data-audit-snapshot-sum-aggregate.output';
import { DataAuditSnapshotMinAggregate } from './data-audit-snapshot-min-aggregate.output';
import { DataAuditSnapshotMaxAggregate } from './data-audit-snapshot-max-aggregate.output';

@ObjectType()
export class DataAuditSnapshotGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    sourceEndpoint!: string;

    @Field(() => String, {nullable:true})
    sourceRecordId?: string;

    @Field(() => String, {nullable:true})
    sourceRecordType?: string;

    @Field(() => String, {nullable:false})
    payloadHash!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    rawPayload!: any;

    @Field(() => Date, {nullable:false})
    fetchedAt!: Date | string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => DataAuditSnapshotCountAggregate, {nullable:true})
    _count?: DataAuditSnapshotCountAggregate;

    @Field(() => DataAuditSnapshotAvgAggregate, {nullable:true})
    _avg?: DataAuditSnapshotAvgAggregate;

    @Field(() => DataAuditSnapshotSumAggregate, {nullable:true})
    _sum?: DataAuditSnapshotSumAggregate;

    @Field(() => DataAuditSnapshotMinAggregate, {nullable:true})
    _min?: DataAuditSnapshotMinAggregate;

    @Field(() => DataAuditSnapshotMaxAggregate, {nullable:true})
    _max?: DataAuditSnapshotMaxAggregate;
}
