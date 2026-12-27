import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from '../prisma/csp-accountability-snapshot-source.enum';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class CspAccountabilitySnapshotUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => Date, {nullable:true})
    capturedAt?: Date | string;

    @Field(() => Int, {nullable:false})
    onGround!: number;

    @Field(() => Int, {nullable:false})
    offGround!: number;

    @Field(() => Int, {nullable:false})
    headcount!: number;

    @Field(() => Int, {nullable:true})
    unverifiedCount?: number;

    @Field(() => Int, {nullable:true})
    reconciliationRequired?: number;

    @Field(() => CspAccountabilitySnapshotSource, {nullable:true})
    source?: keyof typeof CspAccountabilitySnapshotSource;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata?: any;
}
