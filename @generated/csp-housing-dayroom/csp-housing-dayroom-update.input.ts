import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspHousingPodUpdateOneRequiredWithoutDayroomsNestedInput } from '../csp-housing-pod/csp-housing-pod-update-one-required-without-dayrooms-nested.input';
import { CspHousingTierUpdateManyWithoutDayroomNestedInput } from '../csp-housing-tier/csp-housing-tier-update-many-without-dayroom-nested.input';

@InputType()
export class CspHousingDayroomUpdateInput {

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

    @Field(() => CspHousingPodUpdateOneRequiredWithoutDayroomsNestedInput, {nullable:true})
    pod?: CspHousingPodUpdateOneRequiredWithoutDayroomsNestedInput;

    @Field(() => CspHousingTierUpdateManyWithoutDayroomNestedInput, {nullable:true})
    tiers?: CspHousingTierUpdateManyWithoutDayroomNestedInput;
}
