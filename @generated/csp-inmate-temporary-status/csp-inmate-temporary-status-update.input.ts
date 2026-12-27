import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspInmateTemporaryStatusKindFieldUpdateOperationsInput } from '../prisma/enum-csp-inmate-temporary-status-kind-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspInmateUpdateOneRequiredWithoutTemporaryStatusNestedInput } from '../csp-inmate/csp-inmate-update-one-required-without-temporary-status-nested.input';

@InputType()
export class CspInmateTemporaryStatusUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspInmateTemporaryStatusKindFieldUpdateOperationsInput, {nullable:true})
    statusKind?: EnumCspInmateTemporaryStatusKindFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    effectiveAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    endedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspInmateUpdateOneRequiredWithoutTemporaryStatusNestedInput, {nullable:true})
    inmate?: CspInmateUpdateOneRequiredWithoutTemporaryStatusNestedInput;
}
