import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditSnapshotMaxAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    auditRunId?: number;

    @Field(() => String, {nullable:true})
    sourceEndpoint?: string;

    @Field(() => String, {nullable:true})
    sourceRecordId?: string;

    @Field(() => String, {nullable:true})
    sourceRecordType?: string;

    @Field(() => String, {nullable:true})
    payloadHash?: string;

    @Field(() => Date, {nullable:true})
    fetchedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
