import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspInmateRecordStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-inmate-record-status-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutInmatesNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-inmates-nested.input';
import { CspHousingAssignmentUpdateManyWithoutInmateNestedInput } from '../csp-housing-assignment/csp-housing-assignment-update-many-without-inmate-nested.input';
import { CspInmateTemporaryStatusUpdateManyWithoutInmateNestedInput } from '../csp-inmate-temporary-status/csp-inmate-temporary-status-update-many-without-inmate-nested.input';
import { CspDeescalationRequestUpdateManyWithoutInmateNestedInput } from '../csp-deescalation-request/csp-deescalation-request-update-many-without-inmate-nested.input';
import { CspPorterAssignmentUpdateManyWithoutInmateNestedInput } from '../csp-porter-assignment/csp-porter-assignment-update-many-without-inmate-nested.input';

@InputType()
export class CspInmateUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    institutionalId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    firstName?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    lastName?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspInmateRecordStatusFieldUpdateOperationsInput, {nullable:true})
    recordStatus?: EnumCspInmateRecordStatusFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutInmatesNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutInmatesNestedInput;

    @Field(() => CspHousingAssignmentUpdateManyWithoutInmateNestedInput, {nullable:true})
    assignments?: CspHousingAssignmentUpdateManyWithoutInmateNestedInput;

    @Field(() => CspInmateTemporaryStatusUpdateManyWithoutInmateNestedInput, {nullable:true})
    temporaryStatus?: CspInmateTemporaryStatusUpdateManyWithoutInmateNestedInput;

    @Field(() => CspDeescalationRequestUpdateManyWithoutInmateNestedInput, {nullable:true})
    requests?: CspDeescalationRequestUpdateManyWithoutInmateNestedInput;

    @Field(() => CspPorterAssignmentUpdateManyWithoutInmateNestedInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentUpdateManyWithoutInmateNestedInput;
}
