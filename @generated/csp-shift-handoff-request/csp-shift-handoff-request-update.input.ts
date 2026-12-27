import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { CspShiftHandoffUpdateOneRequiredWithoutRequestLinksNestedInput } from '../csp-shift-handoff/csp-shift-handoff-update-one-required-without-request-links-nested.input';
import { CspDeescalationRequestUpdateOneRequiredWithoutHandoffLinksNestedInput } from '../csp-deescalation-request/csp-deescalation-request-update-one-required-without-handoff-links-nested.input';

@InputType()
export class CspShiftHandoffRequestUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => CspShiftHandoffUpdateOneRequiredWithoutRequestLinksNestedInput, {nullable:true})
    handoff?: CspShiftHandoffUpdateOneRequiredWithoutRequestLinksNestedInput;

    @Field(() => CspDeescalationRequestUpdateOneRequiredWithoutHandoffLinksNestedInput, {nullable:true})
    request?: CspDeescalationRequestUpdateOneRequiredWithoutHandoffLinksNestedInput;
}
