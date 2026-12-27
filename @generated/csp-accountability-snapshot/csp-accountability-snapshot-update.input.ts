import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { EnumCspAccountabilitySnapshotSourceFieldUpdateOperationsInput } from '../prisma/enum-csp-accountability-snapshot-source-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { CspOperationsFacilityUpdateOneRequiredWithoutSnapshotsNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-snapshots-nested.input';

@InputType()
export class CspAccountabilitySnapshotUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    capturedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    onGround?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    offGround?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    headcount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    unverifiedCount?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    reconciliationRequired?: IntFieldUpdateOperationsInput;

    @Field(() => EnumCspAccountabilitySnapshotSourceFieldUpdateOperationsInput, {nullable:true})
    source?: EnumCspAccountabilitySnapshotSourceFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    metadata?: any;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutSnapshotsNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutSnapshotsNestedInput;
}
