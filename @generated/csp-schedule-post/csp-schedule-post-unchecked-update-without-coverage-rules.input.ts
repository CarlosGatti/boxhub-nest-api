import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { CspScheduleAssignmentUncheckedUpdateManyWithoutPostNestedInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-update-many-without-post-nested.input';

@InputType()
export class CspSchedulePostUncheckedUpdateWithoutCoverageRulesInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    unitId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => CspScheduleAssignmentUncheckedUpdateManyWithoutPostNestedInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedUpdateManyWithoutPostNestedInput;
}
