import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditSchemaFieldAuditRunIdFieldPathCompoundUniqueInput } from './data-audit-schema-field-audit-run-id-field-path-compound-unique.input';
import { DataAuditSchemaFieldWhereInput } from './data-audit-schema-field-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { FloatFilter } from '../prisma/float-filter.input';
import { EnumDataAuditFieldClassificationFilter } from '../prisma/enum-data-audit-field-classification-filter.input';
import { BoolNullableFilter } from '../prisma/bool-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DataAuditRunRelationFilter } from '../data-audit-run/data-audit-run-relation-filter.input';

@InputType()
export class DataAuditSchemaFieldWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => DataAuditSchemaFieldAuditRunIdFieldPathCompoundUniqueInput, {nullable:true})
    auditRunId_fieldPath?: DataAuditSchemaFieldAuditRunIdFieldPathCompoundUniqueInput;

    @Field(() => [DataAuditSchemaFieldWhereInput], {nullable:true})
    AND?: Array<DataAuditSchemaFieldWhereInput>;

    @Field(() => [DataAuditSchemaFieldWhereInput], {nullable:true})
    OR?: Array<DataAuditSchemaFieldWhereInput>;

    @Field(() => [DataAuditSchemaFieldWhereInput], {nullable:true})
    NOT?: Array<DataAuditSchemaFieldWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    auditRunId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    fieldPath?: StringFilter;

    @Field(() => JsonFilter, {nullable:true})
    detectedTypes?: JsonFilter;

    @Field(() => IntFilter, {nullable:true})
    occurrenceCount?: IntFilter;

    @Field(() => FloatFilter, {nullable:true})
    profileCoverage?: FloatFilter;

    @Field(() => EnumDataAuditFieldClassificationFilter, {nullable:true})
    classification?: EnumDataAuditFieldClassificationFilter;

    @Field(() => BoolNullableFilter, {nullable:true})
    expectedPublic?: BoolNullableFilter;

    @Field(() => BoolNullableFilter, {nullable:true})
    academyUseful?: BoolNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    sampleValueMasked?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    notes?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DataAuditRunRelationFilter, {nullable:true})
    auditRun?: DataAuditRunRelationFilter;
}
