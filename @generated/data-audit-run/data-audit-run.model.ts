import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { DataAuditRunStatus } from '../prisma/data-audit-run-status.enum';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditSnapshot } from '../data-audit-snapshot/data-audit-snapshot.model';
import { DataAuditProfile } from '../data-audit-profile/data-audit-profile.model';
import { DataAuditSchemaField } from '../data-audit-schema-field/data-audit-schema-field.model';
import { DataAuditFinding } from '../data-audit-finding/data-audit-finding.model';
import { DataAuditShare } from '../data-audit-share/data-audit-share.model';
import { DataAuditRunCount } from './data-audit-run-count.output';

@ObjectType()
export class DataAuditRun {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => DataAuditRunStatus, {nullable:false,defaultValue:'PENDING'})
    status!: keyof typeof DataAuditRunStatus;

    @Field(() => String, {nullable:false,defaultValue:'REQUEST_PUBLIC_API'})
    source!: string;

    @Field(() => String, {nullable:true})
    sourceBaseUrl!: string | null;

    @Field(() => Date, {nullable:true})
    startedAt!: Date | null;

    @Field(() => Date, {nullable:true})
    completedAt!: Date | null;

    @Field(() => Date, {nullable:true})
    failedAt!: Date | null;

    @Field(() => Int, {nullable:true})
    requestedByUserId!: number | null;

    @Field(() => Int, {nullable:false,defaultValue:0})
    requestCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    profileCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    agentCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    lenderCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    newProfileCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    changedProfileCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    removedProfileCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    discrepancyCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    exposureFindingCount!: number;

    @Field(() => Int, {nullable:false,defaultValue:0})
    schemaFieldCount!: number;

    @Field(() => String, {nullable:true})
    errorMessage!: string | null;

    @Field(() => GraphQLJSON, {nullable:true})
    overviewMetrics!: any | null;

    @Field(() => GraphQLJSON, {nullable:true})
    contentInsights!: any | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => [DataAuditSnapshot], {nullable:true})
    snapshots?: Array<DataAuditSnapshot>;

    @Field(() => [DataAuditProfile], {nullable:true})
    profiles?: Array<DataAuditProfile>;

    @Field(() => [DataAuditSchemaField], {nullable:true})
    schemaFields?: Array<DataAuditSchemaField>;

    @Field(() => [DataAuditFinding], {nullable:true})
    findings?: Array<DataAuditFinding>;

    @Field(() => [DataAuditShare], {nullable:true})
    shares?: Array<DataAuditShare>;

    @Field(() => DataAuditRunCount, {nullable:false})
    _count?: DataAuditRunCount;
}
