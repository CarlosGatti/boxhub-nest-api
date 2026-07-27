import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { EnumDataAuditRunStatusFilter } from '../prisma/enum-data-audit-run-status-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DataAuditSnapshotListRelationFilter } from '../data-audit-snapshot/data-audit-snapshot-list-relation-filter.input';
import { DataAuditProfileListRelationFilter } from '../data-audit-profile/data-audit-profile-list-relation-filter.input';
import { DataAuditSchemaFieldListRelationFilter } from '../data-audit-schema-field/data-audit-schema-field-list-relation-filter.input';
import { DataAuditFindingListRelationFilter } from '../data-audit-finding/data-audit-finding-list-relation-filter.input';
import { DataAuditShareListRelationFilter } from '../data-audit-share/data-audit-share-list-relation-filter.input';

@InputType()
export class DataAuditRunWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => [DataAuditRunWhereInput], {nullable:true})
    AND?: Array<DataAuditRunWhereInput>;

    @Field(() => [DataAuditRunWhereInput], {nullable:true})
    OR?: Array<DataAuditRunWhereInput>;

    @Field(() => [DataAuditRunWhereInput], {nullable:true})
    NOT?: Array<DataAuditRunWhereInput>;

    @Field(() => EnumDataAuditRunStatusFilter, {nullable:true})
    status?: EnumDataAuditRunStatusFilter;

    @Field(() => StringFilter, {nullable:true})
    source?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    sourceBaseUrl?: StringNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    startedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    completedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    failedAt?: DateTimeNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    requestedByUserId?: IntNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    requestCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    profileCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    agentCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    lenderCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    newProfileCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    changedProfileCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    removedProfileCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    discrepancyCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    exposureFindingCount?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    schemaFieldCount?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    errorMessage?: StringNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    overviewMetrics?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    contentInsights?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DataAuditSnapshotListRelationFilter, {nullable:true})
    snapshots?: DataAuditSnapshotListRelationFilter;

    @Field(() => DataAuditProfileListRelationFilter, {nullable:true})
    profiles?: DataAuditProfileListRelationFilter;

    @Field(() => DataAuditSchemaFieldListRelationFilter, {nullable:true})
    schemaFields?: DataAuditSchemaFieldListRelationFilter;

    @Field(() => DataAuditFindingListRelationFilter, {nullable:true})
    findings?: DataAuditFindingListRelationFilter;

    @Field(() => DataAuditShareListRelationFilter, {nullable:true})
    shares?: DataAuditShareListRelationFilter;
}
