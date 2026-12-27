import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateNestedOneWithoutRequestLinksInput } from '../csp-shift-handoff/csp-shift-handoff-create-nested-one-without-request-links.input';
import { CspDeescalationRequestCreateNestedOneWithoutHandoffLinksInput } from '../csp-deescalation-request/csp-deescalation-request-create-nested-one-without-handoff-links.input';

@InputType()
export class CspShiftHandoffRequestCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspShiftHandoffCreateNestedOneWithoutRequestLinksInput, {nullable:false})
    handoff!: CspShiftHandoffCreateNestedOneWithoutRequestLinksInput;

    @Field(() => CspDeescalationRequestCreateNestedOneWithoutHandoffLinksInput, {nullable:false})
    request!: CspDeescalationRequestCreateNestedOneWithoutHandoffLinksInput;
}
