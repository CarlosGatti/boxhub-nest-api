import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspHousingTierUpdateOneRequiredWithoutCellsNestedInput } from '../csp-housing-tier/csp-housing-tier-update-one-required-without-cells-nested.input';
import { CspHousingAssignmentUpdateManyWithoutCellNestedInput } from '../csp-housing-assignment/csp-housing-assignment-update-many-without-cell-nested.input';

@InputType()
export class CspHousingCellUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    capacity?: IntFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => CspHousingTierUpdateOneRequiredWithoutCellsNestedInput, {nullable:true})
    tier?: CspHousingTierUpdateOneRequiredWithoutCellsNestedInput;

    @Field(() => CspHousingAssignmentUpdateManyWithoutCellNestedInput, {nullable:true})
    assignments?: CspHousingAssignmentUpdateManyWithoutCellNestedInput;
}
