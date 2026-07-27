import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { EnumDataAuditRunStatusFieldUpdateOperationsInput } from '../prisma/enum-data-audit-run-status-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DataAuditSnapshotUncheckedUpdateManyWithoutAuditRunNestedInput } from '../data-audit-snapshot/data-audit-snapshot-unchecked-update-many-without-audit-run-nested.input';
import { DataAuditProfileUncheckedUpdateManyWithoutAuditRunNestedInput } from '../data-audit-profile/data-audit-profile-unchecked-update-many-without-audit-run-nested.input';
import { DataAuditSchemaFieldUncheckedUpdateManyWithoutAuditRunNestedInput } from '../data-audit-schema-field/data-audit-schema-field-unchecked-update-many-without-audit-run-nested.input';
import { DataAuditFindingUncheckedUpdateManyWithoutAuditRunNestedInput } from '../data-audit-finding/data-audit-finding-unchecked-update-many-without-audit-run-nested.input';
import { DataAuditShareUncheckedUpdateManyWithoutAuditRunNestedInput } from '../data-audit-share/data-audit-share-unchecked-update-many-without-audit-run-nested.input';

@InputType()
export class DataAuditRunUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

    @Field(() => EnumDataAuditRunStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumDataAuditRunStatusFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    source?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    sourceBaseUrl?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    startedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    completedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    failedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    requestedByUserId?: NullableIntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    requestCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    profileCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    agentCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    lenderCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    newProfileCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    changedProfileCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    removedProfileCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    discrepancyCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    exposureFindingCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    schemaFieldCount?: IntFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    errorMessage?: NullableStringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    overviewMetrics?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    contentInsights?: any;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DataAuditSnapshotUncheckedUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    snapshots?: DataAuditSnapshotUncheckedUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditProfileUncheckedUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    profiles?: DataAuditProfileUncheckedUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditSchemaFieldUncheckedUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    schemaFields?: DataAuditSchemaFieldUncheckedUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditFindingUncheckedUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    findings?: DataAuditFindingUncheckedUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditShareUncheckedUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    shares?: DataAuditShareUncheckedUpdateManyWithoutAuditRunNestedInput;
}
