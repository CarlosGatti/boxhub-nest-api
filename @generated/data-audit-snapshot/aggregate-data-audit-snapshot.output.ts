import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DataAuditSnapshotCountAggregate } from './data-audit-snapshot-count-aggregate.output';
import { DataAuditSnapshotAvgAggregate } from './data-audit-snapshot-avg-aggregate.output';
import { DataAuditSnapshotSumAggregate } from './data-audit-snapshot-sum-aggregate.output';
import { DataAuditSnapshotMinAggregate } from './data-audit-snapshot-min-aggregate.output';
import { DataAuditSnapshotMaxAggregate } from './data-audit-snapshot-max-aggregate.output';

@ObjectType()
export class AggregateDataAuditSnapshot {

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
