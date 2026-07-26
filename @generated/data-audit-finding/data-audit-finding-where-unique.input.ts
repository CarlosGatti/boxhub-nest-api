import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditFindingWhereInput } from './data-audit-finding-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { EnumDataAuditFindingCategoryFilter } from '../prisma/enum-data-audit-finding-category-filter.input';
import { EnumDataAuditFindingSeverityFilter } from '../prisma/enum-data-audit-finding-severity-filter.input';
import { EnumDataAuditFindingStatusFilter } from '../prisma/enum-data-audit-finding-status-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DataAuditRunRelationFilter } from '../data-audit-run/data-audit-run-relation-filter.input';
import { DataAuditProfileNullableRelationFilter } from '../data-audit-profile/data-audit-profile-nullable-relation-filter.input';

@InputType()
export class DataAuditFindingWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => [DataAuditFindingWhereInput], {nullable:true})
    AND?: Array<DataAuditFindingWhereInput>;

    @Field(() => [DataAuditFindingWhereInput], {nullable:true})
    OR?: Array<DataAuditFindingWhereInput>;

    @Field(() => [DataAuditFindingWhereInput], {nullable:true})
    NOT?: Array<DataAuditFindingWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    auditRunId?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    profileId?: IntNullableFilter;

    @Field(() => EnumDataAuditFindingCategoryFilter, {nullable:true})
    category?: EnumDataAuditFindingCategoryFilter;

    @Field(() => EnumDataAuditFindingSeverityFilter, {nullable:true})
    severity?: EnumDataAuditFindingSeverityFilter;

    @Field(() => EnumDataAuditFindingStatusFilter, {nullable:true})
    status?: EnumDataAuditFindingStatusFilter;

    @Field(() => StringFilter, {nullable:true})
    ruleCode?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    title?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    description?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    fieldPath?: StringNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    expectedValue?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    actualValue?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    evidence?: JsonNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    recommendation?: StringNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    reviewedByUserId?: IntNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    reviewedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    reviewNote?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DataAuditRunRelationFilter, {nullable:true})
    auditRun?: DataAuditRunRelationFilter;

    @Field(() => DataAuditProfileNullableRelationFilter, {nullable:true})
    profile?: DataAuditProfileNullableRelationFilter;
}
