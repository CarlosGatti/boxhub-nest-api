import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { EnumDataAuditFindingCategoryFieldUpdateOperationsInput } from '../prisma/enum-data-audit-finding-category-field-update-operations.input';
import { EnumDataAuditFindingSeverityFieldUpdateOperationsInput } from '../prisma/enum-data-audit-finding-severity-field-update-operations.input';
import { EnumDataAuditFindingStatusFieldUpdateOperationsInput } from '../prisma/enum-data-audit-finding-status-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DataAuditRunUpdateOneRequiredWithoutFindingsNestedInput } from '../data-audit-run/data-audit-run-update-one-required-without-findings-nested.input';
import { DataAuditProfileUpdateOneWithoutFindingsNestedInput } from '../data-audit-profile/data-audit-profile-update-one-without-findings-nested.input';

@InputType()
export class DataAuditFindingUpdateInput {

    @Field(() => EnumDataAuditFindingCategoryFieldUpdateOperationsInput, {nullable:true})
    category?: EnumDataAuditFindingCategoryFieldUpdateOperationsInput;

    @Field(() => EnumDataAuditFindingSeverityFieldUpdateOperationsInput, {nullable:true})
    severity?: EnumDataAuditFindingSeverityFieldUpdateOperationsInput;

    @Field(() => EnumDataAuditFindingStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumDataAuditFindingStatusFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    ruleCode?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    title?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    description?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    fieldPath?: NullableStringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    expectedValue?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    actualValue?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    evidence?: any;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    recommendation?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    reviewedByUserId?: NullableIntFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    reviewNote?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DataAuditRunUpdateOneRequiredWithoutFindingsNestedInput, {nullable:true})
    auditRun?: DataAuditRunUpdateOneRequiredWithoutFindingsNestedInput;

    @Field(() => DataAuditProfileUpdateOneWithoutFindingsNestedInput, {nullable:true})
    profile?: DataAuditProfileUpdateOneWithoutFindingsNestedInput;
}
