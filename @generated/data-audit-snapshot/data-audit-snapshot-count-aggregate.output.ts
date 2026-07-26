import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditSnapshotCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => Int, {nullable:false})
    sourceEndpoint!: number;

    @Field(() => Int, {nullable:false})
    sourceRecordId!: number;

    @Field(() => Int, {nullable:false})
    sourceRecordType!: number;

    @Field(() => Int, {nullable:false})
    payloadHash!: number;

    @Field(() => Int, {nullable:false})
    rawPayload!: number;

    @Field(() => Int, {nullable:false})
    fetchedAt!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
