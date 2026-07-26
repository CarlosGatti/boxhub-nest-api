import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditRunCreateNestedOneWithoutSnapshotsInput } from '../data-audit-run/data-audit-run-create-nested-one-without-snapshots.input';

@InputType()
export class DataAuditSnapshotCreateInput {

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

    @Field(() => DataAuditRunCreateNestedOneWithoutSnapshotsInput, {nullable:false})
    auditRun!: DataAuditRunCreateNestedOneWithoutSnapshotsInput;
}
