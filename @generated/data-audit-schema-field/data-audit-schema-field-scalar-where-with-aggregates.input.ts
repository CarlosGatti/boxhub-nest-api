import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { JsonWithAggregatesFilter } from '../prisma/json-with-aggregates-filter.input';
import { FloatWithAggregatesFilter } from '../prisma/float-with-aggregates-filter.input';
import { EnumDataAuditFieldClassificationWithAggregatesFilter } from '../prisma/enum-data-audit-field-classification-with-aggregates-filter.input';
import { BoolNullableWithAggregatesFilter } from '../prisma/bool-nullable-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DataAuditSchemaFieldScalarWhereWithAggregatesInput {

    @Field(() => [DataAuditSchemaFieldScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DataAuditSchemaFieldScalarWhereWithAggregatesInput>;

    @Field(() => [DataAuditSchemaFieldScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DataAuditSchemaFieldScalarWhereWithAggregatesInput>;

    @Field(() => [DataAuditSchemaFieldScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DataAuditSchemaFieldScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    auditRunId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    fieldPath?: StringWithAggregatesFilter;

    @Field(() => JsonWithAggregatesFilter, {nullable:true})
    detectedTypes?: JsonWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    occurrenceCount?: IntWithAggregatesFilter;

    @Field(() => FloatWithAggregatesFilter, {nullable:true})
    profileCoverage?: FloatWithAggregatesFilter;

    @Field(() => EnumDataAuditFieldClassificationWithAggregatesFilter, {nullable:true})
    classification?: EnumDataAuditFieldClassificationWithAggregatesFilter;

    @Field(() => BoolNullableWithAggregatesFilter, {nullable:true})
    expectedPublic?: BoolNullableWithAggregatesFilter;

    @Field(() => BoolNullableWithAggregatesFilter, {nullable:true})
    academyUseful?: BoolNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    sampleValueMasked?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    notes?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
