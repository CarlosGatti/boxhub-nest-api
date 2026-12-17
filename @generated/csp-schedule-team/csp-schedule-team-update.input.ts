import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { CspScheduleUnitUpdateOneRequiredWithoutTeamsNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-required-without-teams-nested.input';
import { CspScheduleEmployeeUpdateManyWithoutTeamNestedInput } from '../csp-schedule-employee/csp-schedule-employee-update-many-without-team-nested.input';

@InputType()
export class CspScheduleTeamUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    sortOrder?: IntFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitUpdateOneRequiredWithoutTeamsNestedInput, {nullable:true})
    unit?: CspScheduleUnitUpdateOneRequiredWithoutTeamsNestedInput;

    @Field(() => CspScheduleEmployeeUpdateManyWithoutTeamNestedInput, {nullable:true})
    employees?: CspScheduleEmployeeUpdateManyWithoutTeamNestedInput;
}
