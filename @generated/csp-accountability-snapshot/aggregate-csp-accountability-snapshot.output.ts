import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotCountAggregate } from './csp-accountability-snapshot-count-aggregate.output';
import { CspAccountabilitySnapshotAvgAggregate } from './csp-accountability-snapshot-avg-aggregate.output';
import { CspAccountabilitySnapshotSumAggregate } from './csp-accountability-snapshot-sum-aggregate.output';
import { CspAccountabilitySnapshotMinAggregate } from './csp-accountability-snapshot-min-aggregate.output';
import { CspAccountabilitySnapshotMaxAggregate } from './csp-accountability-snapshot-max-aggregate.output';

@ObjectType()
export class AggregateCspAccountabilitySnapshot {

    @Field(() => CspAccountabilitySnapshotCountAggregate, {nullable:true})
    _count?: CspAccountabilitySnapshotCountAggregate;

    @Field(() => CspAccountabilitySnapshotAvgAggregate, {nullable:true})
    _avg?: CspAccountabilitySnapshotAvgAggregate;

    @Field(() => CspAccountabilitySnapshotSumAggregate, {nullable:true})
    _sum?: CspAccountabilitySnapshotSumAggregate;

    @Field(() => CspAccountabilitySnapshotMinAggregate, {nullable:true})
    _min?: CspAccountabilitySnapshotMinAggregate;

    @Field(() => CspAccountabilitySnapshotMaxAggregate, {nullable:true})
    _max?: CspAccountabilitySnapshotMaxAggregate;
}
