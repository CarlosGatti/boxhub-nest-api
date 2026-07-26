import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { FloatFieldUpdateOperationsInput } from '../prisma/float-field-update-operations.input';
import { EnumDataAuditFieldClassificationFieldUpdateOperationsInput } from '../prisma/enum-data-audit-field-classification-field-update-operations.input';
import { NullableBoolFieldUpdateOperationsInput } from '../prisma/nullable-bool-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DataAuditRunUpdateOneRequiredWithoutSchemaFieldsNestedInput } from '../data-audit-run/data-audit-run-update-one-required-without-schema-fields-nested.input';

@InputType()
export class DataAuditSchemaFieldUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    fieldPath?: StringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    detectedTypes?: any;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    occurrenceCount?: IntFieldUpdateOperationsInput;

    @Field(() => FloatFieldUpdateOperationsInput, {nullable:true})
    profileCoverage?: FloatFieldUpdateOperationsInput;

    @Field(() => EnumDataAuditFieldClassificationFieldUpdateOperationsInput, {nullable:true})
    classification?: EnumDataAuditFieldClassificationFieldUpdateOperationsInput;

    @Field(() => NullableBoolFieldUpdateOperationsInput, {nullable:true})
    expectedPublic?: NullableBoolFieldUpdateOperationsInput;

    @Field(() => NullableBoolFieldUpdateOperationsInput, {nullable:true})
    academyUseful?: NullableBoolFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    sampleValueMasked?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    notes?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DataAuditRunUpdateOneRequiredWithoutSchemaFieldsNestedInput, {nullable:true})
    auditRun?: DataAuditRunUpdateOneRequiredWithoutSchemaFieldsNestedInput;
}
