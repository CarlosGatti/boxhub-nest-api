import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditRun } from '../data-audit-run/data-audit-run.model';

@ObjectType()
export class DataAuditSnapshot {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    sourceEndpoint!: string;

    @Field(() => String, {nullable:true})
    sourceRecordId!: string | null;

    @Field(() => String, {nullable:true})
    sourceRecordType!: string | null;

    @Field(() => String, {nullable:false})
    payloadHash!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    rawPayload!: any;

    @Field(() => Date, {nullable:false})
    fetchedAt!: Date;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => DataAuditRun, {nullable:false})
    auditRun?: DataAuditRun;
}
