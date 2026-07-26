import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class DataAuditSnapshotUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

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

    @Field(() => Date, {nullable:true})
    fetchedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
