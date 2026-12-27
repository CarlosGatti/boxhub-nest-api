import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { CspShiftHandoffUpdateOneRequiredWithoutRequestLinksNestedInput } from '../csp-shift-handoff/csp-shift-handoff-update-one-required-without-request-links-nested.input';

@InputType()
export class CspShiftHandoffRequestUpdateWithoutRequestInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => CspShiftHandoffUpdateOneRequiredWithoutRequestLinksNestedInput, {nullable:true})
    handoff?: CspShiftHandoffUpdateOneRequiredWithoutRequestLinksNestedInput;
}
