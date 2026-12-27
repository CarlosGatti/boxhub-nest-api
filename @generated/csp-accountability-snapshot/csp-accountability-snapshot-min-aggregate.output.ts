import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from '../prisma/csp-accountability-snapshot-source.enum';

@ObjectType()
export class CspAccountabilitySnapshotMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    facilityId?: string;

    @Field(() => Date, {nullable:true})
    capturedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    onGround?: number;

    @Field(() => Int, {nullable:true})
    offGround?: number;

    @Field(() => Int, {nullable:true})
    headcount?: number;

    @Field(() => Int, {nullable:true})
    unverifiedCount?: number;

    @Field(() => Int, {nullable:true})
    reconciliationRequired?: number;

    @Field(() => CspAccountabilitySnapshotSource, {nullable:true})
    source?: keyof typeof CspAccountabilitySnapshotSource;
}
