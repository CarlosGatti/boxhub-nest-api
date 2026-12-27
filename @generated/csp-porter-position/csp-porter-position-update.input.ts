import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutPorterPositionsNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-porter-positions-nested.input';
import { CspAdministrativeAreaUpdateOneWithoutPorterPositionsNestedInput } from '../csp-administrative-area/csp-administrative-area-update-one-without-porter-positions-nested.input';
import { CspPorterAssignmentUpdateManyWithoutPositionNestedInput } from '../csp-porter-assignment/csp-porter-assignment-update-many-without-position-nested.input';

@InputType()
export class CspPorterPositionUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    description?: NullableStringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    maxActiveAssignments?: IntFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutPorterPositionsNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutPorterPositionsNestedInput;

    @Field(() => CspAdministrativeAreaUpdateOneWithoutPorterPositionsNestedInput, {nullable:true})
    administrativeArea?: CspAdministrativeAreaUpdateOneWithoutPorterPositionsNestedInput;

    @Field(() => CspPorterAssignmentUpdateManyWithoutPositionNestedInput, {nullable:true})
    assignments?: CspPorterAssignmentUpdateManyWithoutPositionNestedInput;
}
