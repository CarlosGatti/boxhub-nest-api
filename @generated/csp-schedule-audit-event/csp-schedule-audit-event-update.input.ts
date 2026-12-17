import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleRevisionUpdateOneWithoutAuditEventsNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-without-audit-events-nested.input';
import { UserUpdateOneRequiredWithoutCspScheduleAuditEventsNestedInput } from '../user/user-update-one-required-without-csp-schedule-audit-events-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAuditEventUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unitId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    action?: StringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    payload?: any;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUpdateOneWithoutAuditEventsNestedInput, {nullable:true})
    revision?: CspScheduleRevisionUpdateOneWithoutAuditEventsNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspScheduleAuditEventsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspScheduleAuditEventsNestedInput)
    actor?: UserUpdateOneRequiredWithoutCspScheduleAuditEventsNestedInput;
}
