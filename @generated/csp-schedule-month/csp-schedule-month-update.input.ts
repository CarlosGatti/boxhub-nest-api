import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { CspScheduleUnitUpdateOneRequiredWithoutMonthsNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-required-without-months-nested.input';
import { CspScheduleRevisionUpdateManyWithoutScheduleMonthNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-many-without-schedule-month-nested.input';
import { CspScheduleRevisionUpdateOneWithoutPublishedForMonthNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-without-published-for-month-nested.input';

@InputType()
export class CspScheduleMonthUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    year?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    month?: IntFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitUpdateOneRequiredWithoutMonthsNestedInput, {nullable:true})
    unit?: CspScheduleUnitUpdateOneRequiredWithoutMonthsNestedInput;

    @Field(() => CspScheduleRevisionUpdateManyWithoutScheduleMonthNestedInput, {nullable:true})
    revisions?: CspScheduleRevisionUpdateManyWithoutScheduleMonthNestedInput;

    @Field(() => CspScheduleRevisionUpdateOneWithoutPublishedForMonthNestedInput, {nullable:true})
    publishedRevision?: CspScheduleRevisionUpdateOneWithoutPublishedForMonthNestedInput;
}
