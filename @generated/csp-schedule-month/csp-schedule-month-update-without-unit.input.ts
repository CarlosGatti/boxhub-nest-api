import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { CspScheduleRevisionUpdateManyWithoutScheduleMonthNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-many-without-schedule-month-nested.input';
import { CspScheduleRevisionUpdateOneWithoutPublishedForMonthNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-without-published-for-month-nested.input';

@InputType()
export class CspScheduleMonthUpdateWithoutUnitInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    year?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    month?: IntFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUpdateManyWithoutScheduleMonthNestedInput, {nullable:true})
    revisions?: CspScheduleRevisionUpdateManyWithoutScheduleMonthNestedInput;

    @Field(() => CspScheduleRevisionUpdateOneWithoutPublishedForMonthNestedInput, {nullable:true})
    publishedRevision?: CspScheduleRevisionUpdateOneWithoutPublishedForMonthNestedInput;
}
