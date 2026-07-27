import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { EnumDataAuditRunStatusFieldUpdateOperationsInput } from '../prisma/enum-data-audit-run-status-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DataAuditSnapshotUpdateManyWithoutAuditRunNestedInput } from '../data-audit-snapshot/data-audit-snapshot-update-many-without-audit-run-nested.input';
import { DataAuditProfileUpdateManyWithoutAuditRunNestedInput } from '../data-audit-profile/data-audit-profile-update-many-without-audit-run-nested.input';
import { DataAuditSchemaFieldUpdateManyWithoutAuditRunNestedInput } from '../data-audit-schema-field/data-audit-schema-field-update-many-without-audit-run-nested.input';
import { DataAuditFindingUpdateManyWithoutAuditRunNestedInput } from '../data-audit-finding/data-audit-finding-update-many-without-audit-run-nested.input';
import { DataAuditShareUpdateManyWithoutAuditRunNestedInput } from '../data-audit-share/data-audit-share-update-many-without-audit-run-nested.input';

@InputType()
export class DataAuditRunUpdateInput {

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

    @Field(() => DataAuditSnapshotUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    snapshots?: DataAuditSnapshotUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditProfileUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    profiles?: DataAuditProfileUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditSchemaFieldUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    schemaFields?: DataAuditSchemaFieldUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditFindingUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    findings?: DataAuditFindingUpdateManyWithoutAuditRunNestedInput;

    @Field(() => DataAuditShareUpdateManyWithoutAuditRunNestedInput, {nullable:true})
    shares?: DataAuditShareUpdateManyWithoutAuditRunNestedInput;
}
