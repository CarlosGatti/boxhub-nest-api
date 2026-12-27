import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { EnumCspPorterCalendarExceptionTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-porter-calendar-exception-type-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { CspPorterWorkCalendarUpdateOneRequiredWithoutExceptionsNestedInput } from '../csp-porter-work-calendar/csp-porter-work-calendar-update-one-required-without-exceptions-nested.input';
import { UserUpdateOneRequiredWithoutCspPorterCalendarExceptionsNestedInput } from '../user/user-update-one-required-without-csp-porter-calendar-exceptions-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterCalendarExceptionUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    date?: DateTimeFieldUpdateOperationsInput;

    @Field(() => EnumCspPorterCalendarExceptionTypeFieldUpdateOperationsInput, {nullable:true})
    exceptionType?: EnumCspPorterCalendarExceptionTypeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    reason?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspPorterWorkCalendarUpdateOneRequiredWithoutExceptionsNestedInput, {nullable:true})
    calendar?: CspPorterWorkCalendarUpdateOneRequiredWithoutExceptionsNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspPorterCalendarExceptionsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspPorterCalendarExceptionsNestedInput)
    createdBy?: UserUpdateOneRequiredWithoutCspPorterCalendarExceptionsNestedInput;
}
