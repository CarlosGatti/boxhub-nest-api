import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from '../prisma/csp-accountability-snapshot-source.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';

@ObjectType()
export class CspAccountabilitySnapshot {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => Date, {nullable:false})
    capturedAt!: Date;

    @Field(() => Int, {nullable:false})
    onGround!: number;

    @Field(() => Int, {nullable:false})
    offGround!: number;

    @Field(() => Int, {nullable:false})
    headcount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    unverifiedCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    reconciliationRequired!: number;

    @Field(() => CspAccountabilitySnapshotSource, {nullable:false,defaultValue:'MANUAL'})
    source!: keyof typeof CspAccountabilitySnapshotSource;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata!: any | null;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;
}
