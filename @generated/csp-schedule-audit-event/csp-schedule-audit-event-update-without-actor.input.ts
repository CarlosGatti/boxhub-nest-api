import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleRevisionUpdateOneWithoutAuditEventsNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-without-audit-events-nested.input';

@InputType()
export class CspScheduleAuditEventUpdateWithoutActorInput {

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
}
