import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspScheduleRevisionUncheckedUpdateManyWithoutScheduleMonthNestedInput } from '../csp-schedule-revision/csp-schedule-revision-unchecked-update-many-without-schedule-month-nested.input';

@InputType()
export class CspScheduleMonthUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unitId?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    year?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    month?: IntFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    publishedRevisionId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUncheckedUpdateManyWithoutScheduleMonthNestedInput, {nullable:true})
    revisions?: CspScheduleRevisionUncheckedUpdateManyWithoutScheduleMonthNestedInput;
}
