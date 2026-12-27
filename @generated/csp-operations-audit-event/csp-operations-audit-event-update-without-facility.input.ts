import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { UserUpdateOneRequiredWithoutCspOperationsAuditEventsNestedInput } from '../user/user-update-one-required-without-csp-operations-audit-events-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class CspOperationsAuditEventUpdateWithoutFacilityInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    action?: StringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    payload?: any;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => UserUpdateOneRequiredWithoutCspOperationsAuditEventsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspOperationsAuditEventsNestedInput)
    actor?: UserUpdateOneRequiredWithoutCspOperationsAuditEventsNestedInput;
}
