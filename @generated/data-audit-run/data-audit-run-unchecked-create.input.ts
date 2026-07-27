import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditRunStatus } from '../prisma/data-audit-run-status.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditSnapshotUncheckedCreateNestedManyWithoutAuditRunInput } from '../data-audit-snapshot/data-audit-snapshot-unchecked-create-nested-many-without-audit-run.input';
import { DataAuditProfileUncheckedCreateNestedManyWithoutAuditRunInput } from '../data-audit-profile/data-audit-profile-unchecked-create-nested-many-without-audit-run.input';
import { DataAuditSchemaFieldUncheckedCreateNestedManyWithoutAuditRunInput } from '../data-audit-schema-field/data-audit-schema-field-unchecked-create-nested-many-without-audit-run.input';
import { DataAuditFindingUncheckedCreateNestedManyWithoutAuditRunInput } from '../data-audit-finding/data-audit-finding-unchecked-create-nested-many-without-audit-run.input';
import { DataAuditShareUncheckedCreateNestedManyWithoutAuditRunInput } from '../data-audit-share/data-audit-share-unchecked-create-nested-many-without-audit-run.input';

@InputType()
export class DataAuditRunUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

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

    @Field(() => DataAuditSnapshotUncheckedCreateNestedManyWithoutAuditRunInput, {nullable:true})
    snapshots?: DataAuditSnapshotUncheckedCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditProfileUncheckedCreateNestedManyWithoutAuditRunInput, {nullable:true})
    profiles?: DataAuditProfileUncheckedCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditSchemaFieldUncheckedCreateNestedManyWithoutAuditRunInput, {nullable:true})
    schemaFields?: DataAuditSchemaFieldUncheckedCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditFindingUncheckedCreateNestedManyWithoutAuditRunInput, {nullable:true})
    findings?: DataAuditFindingUncheckedCreateNestedManyWithoutAuditRunInput;

    @Field(() => DataAuditShareUncheckedCreateNestedManyWithoutAuditRunInput, {nullable:true})
    shares?: DataAuditShareUncheckedCreateNestedManyWithoutAuditRunInput;
}
