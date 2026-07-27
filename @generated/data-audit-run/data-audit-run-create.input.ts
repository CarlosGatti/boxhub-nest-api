import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunStatus } from '../prisma/data-audit-run-status.enum';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditSnapshotCreateNestedManyWithoutAuditRunInput } from '../data-audit-snapshot/data-audit-snapshot-create-nested-many-without-audit-run.input';
import { DataAuditProfileCreateNestedManyWithoutAuditRunInput } from '../data-audit-profile/data-audit-profile-create-nested-many-without-audit-run.input';
import { DataAuditSchemaFieldCreateNestedManyWithoutAuditRunInput } from '../data-audit-schema-field/data-audit-schema-field-create-nested-many-without-audit-run.input';
import { DataAuditFindingCreateNestedManyWithoutAuditRunInput } from '../data-audit-finding/data-audit-finding-create-nested-many-without-audit-run.input';
import { DataAuditShareCreateNestedManyWithoutAuditRunInput } from '../data-audit-share/data-audit-share-create-nested-many-without-audit-run.input';

@InputType()
export class DataAuditRunCreateInput {

    @Field(() => DataAuditRunStatus, {nullable:true})
    status?: keyof typeof DataAuditRunStatus;

    @Field(() => String, {nullable:true})
    source?: string;

    @Field(() => String, {nullable:true})
    sourceBaseUrl?: string;

    @Field(() => Date, {nullable:true})
    startedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    completedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    failedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    requestedByUserId?: number;

    @Field(() => Int, {nullable:true})
    requestCount?: number;

    @Field(() => Int, {nullable:true})
    profileCount?: number;

    @Field(() => Int, {nullable:true})
    agentCount?: number;

    @Field(() => Int, {nullable:true})
    lenderCount?: number;

    @Field(() => Int, {nullable:true})
    newProfileCount?: number;

    @Field(() => Int, {nullable:true})
    changedProfileCount?: number;

    @Field(() => Int, {nullable:true})
    removedProfileCount?: number;

    @Field(() => Int, {nullable:true})
    discrepancyCount?: number;

    @Field(() => Int, {nullable:true})
    exposureFindingCount?: number;

    @Field(() => Int, {nullable:true})
    schemaFieldCount?: number;

    @Field(() => String, {nullable:true})
    errorMessage?: string;

    @Field(() => GraphQLJSON, {nullable:true})
    overviewMetrics?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    contentInsights?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DataAuditSnapshotCreateNestedManyWithoutAuditRunInput, {nullable:true})
    snapshots?: DataAuditSnapshotCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditProfileCreateNestedManyWithoutAuditRunInput, {nullable:true})
    profiles?: DataAuditProfileCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditSchemaFieldCreateNestedManyWithoutAuditRunInput, {nullable:true})
    schemaFields?: DataAuditSchemaFieldCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditFindingCreateNestedManyWithoutAuditRunInput, {nullable:true})
    findings?: DataAuditFindingCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditShareCreateNestedManyWithoutAuditRunInput, {nullable:true})
    shares?: DataAuditShareCreateNestedManyWithoutAuditRunInput;
}
