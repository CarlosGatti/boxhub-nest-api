import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspAdministrativeAreaTypeFieldUpdateOperationsInput } from '../prisma/enum-csp-administrative-area-type-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutAreasNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-areas-nested.input';
import { CspPorterPositionUpdateManyWithoutAdministrativeAreaNestedInput } from '../csp-porter-position/csp-porter-position-update-many-without-administrative-area-nested.input';

@InputType()
export class CspAdministrativeAreaUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    label?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspAdministrativeAreaTypeFieldUpdateOperationsInput, {nullable:true})
    areaType?: EnumCspAdministrativeAreaTypeFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    sortOrder?: IntFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutAreasNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutAreasNestedInput;

    @Field(() => CspPorterPositionUpdateManyWithoutAdministrativeAreaNestedInput, {nullable:true})
    porterPositions?: CspPorterPositionUpdateManyWithoutAdministrativeAreaNestedInput;
}
