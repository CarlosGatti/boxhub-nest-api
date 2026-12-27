import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutPodsNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-pods-nested.input';
import { CspHousingDayroomUpdateManyWithoutPodNestedInput } from '../csp-housing-dayroom/csp-housing-dayroom-update-many-without-pod-nested.input';

@InputType()
export class CspHousingPodUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    sortOrder?: IntFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutPodsNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutPodsNestedInput;

    @Field(() => CspHousingDayroomUpdateManyWithoutPodNestedInput, {nullable:true})
    dayrooms?: CspHousingDayroomUpdateManyWithoutPodNestedInput;
}
