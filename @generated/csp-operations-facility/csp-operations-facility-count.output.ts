import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspOperationsFacilityCount {

    @Field(() => Int, {nullable:false})
    members?: number;

    @Field(() => Int, {nullable:false})
    areas?: number;

    @Field(() => Int, {nullable:false})
    pods?: number;

    @Field(() => Int, {nullable:false})
    inmates?: number;

    @Field(() => Int, {nullable:false})
    snapshots?: number;

    @Field(() => Int, {nullable:false})
    requests?: number;

    @Field(() => Int, {nullable:false})
    handoffs?: number;

    @Field(() => Int, {nullable:false})
    displayProfiles?: number;

    @Field(() => Int, {nullable:false})
    auditEvents?: number;

    @Field(() => Int, {nullable:false})
    porterPositions?: number;

    @Field(() => Int, {nullable:false})
    porterAssignments?: number;

    @Field(() => Int, {nullable:false})
    porterWorkCalendars?: number;
}
