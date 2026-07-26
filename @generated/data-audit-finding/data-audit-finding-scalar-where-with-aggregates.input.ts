import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { IntNullableWithAggregatesFilter } from '../prisma/int-nullable-with-aggregates-filter.input';
import { EnumDataAuditFindingCategoryWithAggregatesFilter } from '../prisma/enum-data-audit-finding-category-with-aggregates-filter.input';
import { EnumDataAuditFindingSeverityWithAggregatesFilter } from '../prisma/enum-data-audit-finding-severity-with-aggregates-filter.input';
import { EnumDataAuditFindingStatusWithAggregatesFilter } from '../prisma/enum-data-audit-finding-status-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DataAuditFindingScalarWhereWithAggregatesInput {

    @Field(() => [DataAuditFindingScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DataAuditFindingScalarWhereWithAggregatesInput>;

    @Field(() => [DataAuditFindingScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DataAuditFindingScalarWhereWithAggregatesInput>;

    @Field(() => [DataAuditFindingScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DataAuditFindingScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    auditRunId?: IntWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    profileId?: IntNullableWithAggregatesFilter;

    @Field(() => EnumDataAuditFindingCategoryWithAggregatesFilter, {nullable:true})
    category?: EnumDataAuditFindingCategoryWithAggregatesFilter;

    @Field(() => EnumDataAuditFindingSeverityWithAggregatesFilter, {nullable:true})
    severity?: EnumDataAuditFindingSeverityWithAggregatesFilter;

    @Field(() => EnumDataAuditFindingStatusWithAggregatesFilter, {nullable:true})
    status?: EnumDataAuditFindingStatusWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    ruleCode?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    title?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    description?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    fieldPath?: StringNullableWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    expectedValue?: JsonNullableWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    actualValue?: JsonNullableWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    evidence?: JsonNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    recommendation?: StringNullableWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    reviewedByUserId?: IntNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    reviewedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    reviewNote?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
