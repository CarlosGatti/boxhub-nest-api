import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspHousingTierKindFieldUpdateOperationsInput } from '../prisma/enum-csp-housing-tier-kind-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspHousingDayroomUpdateOneRequiredWithoutTiersNestedInput } from '../csp-housing-dayroom/csp-housing-dayroom-update-one-required-without-tiers-nested.input';
import { CspHousingCellUpdateManyWithoutTierNestedInput } from '../csp-housing-cell/csp-housing-cell-update-many-without-tier-nested.input';

@InputType()
export class CspHousingTierUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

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

    @Field(() => CspHousingDayroomUpdateOneRequiredWithoutTiersNestedInput, {nullable:true})
    dayroom?: CspHousingDayroomUpdateOneRequiredWithoutTiersNestedInput;

    @Field(() => CspHousingCellUpdateManyWithoutTierNestedInput, {nullable:true})
    cells?: CspHousingCellUpdateManyWithoutTierNestedInput;
}
