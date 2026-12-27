import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutPorterWorkCalendarsNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-porter-work-calendars-nested.input';
import { CspPorterCalendarExceptionUpdateManyWithoutCalendarNestedInput } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-update-many-without-calendar-nested.input';

@InputType()
export class CspPorterWorkCalendarUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    timezone?: StringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    configuredWorkdays?: any;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutPorterWorkCalendarsNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutPorterWorkCalendarsNestedInput;

    @Field(() => CspPorterCalendarExceptionUpdateManyWithoutCalendarNestedInput, {nullable:true})
    exceptions?: CspPorterCalendarExceptionUpdateManyWithoutCalendarNestedInput;
}
