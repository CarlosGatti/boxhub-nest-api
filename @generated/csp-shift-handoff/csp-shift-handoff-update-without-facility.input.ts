import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { UserUpdateOneWithoutCspShiftHandoffsAcknowledgedNestedInput } from '../user/user-update-one-without-csp-shift-handoffs-acknowledged-nested.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestUpdateManyWithoutHandoffNestedInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-update-many-without-handoff-nested.input';

@InputType()
export class CspShiftHandoffUpdateWithoutFacilityInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    fromShiftCode?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    toShiftCode?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    handoffAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    acknowledgedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => UserUpdateOneWithoutCspShiftHandoffsAcknowledgedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneWithoutCspShiftHandoffsAcknowledgedNestedInput)
    acknowledgedBy?: UserUpdateOneWithoutCspShiftHandoffsAcknowledgedNestedInput;

    @Field(() => CspShiftHandoffRequestUpdateManyWithoutHandoffNestedInput, {nullable:true})
    requestLinks?: CspShiftHandoffRequestUpdateManyWithoutHandoffNestedInput;
}
