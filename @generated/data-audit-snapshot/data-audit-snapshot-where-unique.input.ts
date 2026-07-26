import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditSnapshotWhereInput } from './data-audit-snapshot-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DataAuditRunRelationFilter } from '../data-audit-run/data-audit-run-relation-filter.input';

@InputType()
export class DataAuditSnapshotWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => [DataAuditSnapshotWhereInput], {nullable:true})
    AND?: Array<DataAuditSnapshotWhereInput>;

    @Field(() => [DataAuditSnapshotWhereInput], {nullable:true})
    OR?: Array<DataAuditSnapshotWhereInput>;

    @Field(() => [DataAuditSnapshotWhereInput], {nullable:true})
    NOT?: Array<DataAuditSnapshotWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    auditRunId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    sourceEndpoint?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    sourceRecordId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    sourceRecordType?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    payloadHash?: StringFilter;

    @Field(() => JsonFilter, {nullable:true})
    rawPayload?: JsonFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    fetchedAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DataAuditRunRelationFilter, {nullable:true})
    auditRun?: DataAuditRunRelationFilter;
}
