import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspInmateUpdateOneRequiredWithoutAssignmentsNestedInput } from '../csp-inmate/csp-inmate-update-one-required-without-assignments-nested.input';
import { CspHousingCellUpdateOneRequiredWithoutAssignmentsNestedInput } from '../csp-housing-cell/csp-housing-cell-update-one-required-without-assignments-nested.input';
import { UserUpdateOneWithoutCspHousingAssignmentsVerifiedNestedInput } from '../user/user-update-one-without-csp-housing-assignments-verified-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    startedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    endedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspInmateUpdateOneRequiredWithoutAssignmentsNestedInput, {nullable:true})
    inmate?: CspInmateUpdateOneRequiredWithoutAssignmentsNestedInput;

    @Field(() => CspHousingCellUpdateOneRequiredWithoutAssignmentsNestedInput, {nullable:true})
    cell?: CspHousingCellUpdateOneRequiredWithoutAssignmentsNestedInput;

    @Field(() => UserUpdateOneWithoutCspHousingAssignmentsVerifiedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneWithoutCspHousingAssignmentsVerifiedNestedInput)
    verifiedBy?: UserUpdateOneWithoutCspHousingAssignmentsVerifiedNestedInput;
}
