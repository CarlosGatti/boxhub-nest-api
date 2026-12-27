import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableEnumCspDeescalationStatusFieldUpdateOperationsInput } from '../prisma/nullable-enum-csp-deescalation-status-field-update-operations.input';
import { EnumCspDeescalationStatusFieldUpdateOperationsInput } from '../prisma/enum-csp-deescalation-status-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';

@InputType()
export class CspDeescalationRequestEventUncheckedUpdateManyInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    requestId?: StringFieldUpdateOperationsInput;

    @Field(() => NullableEnumCspDeescalationStatusFieldUpdateOperationsInput, {nullable:true})
    fromStatus?: NullableEnumCspDeescalationStatusFieldUpdateOperationsInput;

    @Field(() => EnumCspDeescalationStatusFieldUpdateOperationsInput, {nullable:true})
    toStatus?: EnumCspDeescalationStatusFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    actorUserId?: IntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    occurredAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    note?: NullableStringFieldUpdateOperationsInput;
}
