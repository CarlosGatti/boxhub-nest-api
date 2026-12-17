import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleRevisionUpdateOneWithoutIdempotencyKeysNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-one-without-idempotency-keys-nested.input';

@InputType()
export class CspScheduleIdempotencyUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unitId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    key?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    operation?: StringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    result?: any;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspScheduleRevisionUpdateOneWithoutIdempotencyKeysNestedInput, {nullable:true})
    revision?: CspScheduleRevisionUpdateOneWithoutIdempotencyKeysNestedInput;
}
