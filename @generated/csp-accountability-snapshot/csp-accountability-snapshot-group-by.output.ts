import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from '../prisma/csp-accountability-snapshot-source.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { CspAccountabilitySnapshotCountAggregate } from './csp-accountability-snapshot-count-aggregate.output';
import { CspAccountabilitySnapshotAvgAggregate } from './csp-accountability-snapshot-avg-aggregate.output';
import { CspAccountabilitySnapshotSumAggregate } from './csp-accountability-snapshot-sum-aggregate.output';
import { CspAccountabilitySnapshotMinAggregate } from './csp-accountability-snapshot-min-aggregate.output';
import { CspAccountabilitySnapshotMaxAggregate } from './csp-accountability-snapshot-max-aggregate.output';

@ObjectType()
export class CspAccountabilitySnapshotGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => Date, {nullable:false})
    capturedAt!: Date | string;

    @Field(() => Int, {nullable:false})
    onGround!: number;

    @Field(() => Int, {nullable:false})
    offGround!: number;

    @Field(() => Int, {nullable:false})
    headcount!: number;

    @Field(() => Int, {nullable:false})
    unverifiedCount!: number;

    @Field(() => Int, {nullable:false})
    reconciliationRequired!: number;

    @Field(() => CspAccountabilitySnapshotSource, {nullable:false})
    source!: keyof typeof CspAccountabilitySnapshotSource;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata?: any;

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
