import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { CspScheduleUnitUpdateOneRequiredWithoutTeamsNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-required-without-teams-nested.input';

@InputType()
export class CspScheduleTeamUpdateWithoutEmployeesInput {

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
}
