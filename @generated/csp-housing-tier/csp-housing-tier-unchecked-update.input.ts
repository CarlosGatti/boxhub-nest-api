import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspHousingTierKindFieldUpdateOperationsInput } from '../prisma/enum-csp-housing-tier-kind-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspHousingCellUncheckedUpdateManyWithoutTierNestedInput } from '../csp-housing-cell/csp-housing-cell-unchecked-update-many-without-tier-nested.input';

@InputType()
export class CspHousingTierUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    dayroomId?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspHousingTierKindFieldUpdateOperationsInput, {nullable:true})
    tierKind?: EnumCspHousingTierKindFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    sortOrder?: IntFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => CspHousingCellUncheckedUpdateManyWithoutTierNestedInput, {nullable:true})
    cells?: CspHousingCellUncheckedUpdateManyWithoutTierNestedInput;
}
