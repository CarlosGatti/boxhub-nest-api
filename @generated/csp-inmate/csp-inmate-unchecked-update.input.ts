import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspInmateRecordStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-inmate-record-status-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { CspHousingAssignmentUncheckedUpdateManyWithoutInmateNestedInput } from '../csp-housing-assignment/csp-housing-assignment-unchecked-update-many-without-inmate-nested.input';
import { CspInmateTemporaryStatusUncheckedUpdateManyWithoutInmateNestedInput } from '../csp-inmate-temporary-status/csp-inmate-temporary-status-unchecked-update-many-without-inmate-nested.input';
import { CspDeescalationRequestUncheckedUpdateManyWithoutInmateNestedInput } from '../csp-deescalation-request/csp-deescalation-request-unchecked-update-many-without-inmate-nested.input';
import { CspPorterAssignmentUncheckedUpdateManyWithoutInmateNestedInput } from '../csp-porter-assignment/csp-porter-assignment-unchecked-update-many-without-inmate-nested.input';

@InputType()
export class CspInmateUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    facilityId?: StringFieldUpdateOperationsInput;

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

    @Field(() => CspHousingAssignmentUncheckedUpdateManyWithoutInmateNestedInput, {nullable:true})
    assignments?: CspHousingAssignmentUncheckedUpdateManyWithoutInmateNestedInput;

    @Field(() => CspInmateTemporaryStatusUncheckedUpdateManyWithoutInmateNestedInput, {nullable:true})
    temporaryStatus?: CspInmateTemporaryStatusUncheckedUpdateManyWithoutInmateNestedInput;

    @Field(() => CspDeescalationRequestUncheckedUpdateManyWithoutInmateNestedInput, {nullable:true})
    requests?: CspDeescalationRequestUncheckedUpdateManyWithoutInmateNestedInput;

    @Field(() => CspPorterAssignmentUncheckedUpdateManyWithoutInmateNestedInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentUncheckedUpdateManyWithoutInmateNestedInput;
}
