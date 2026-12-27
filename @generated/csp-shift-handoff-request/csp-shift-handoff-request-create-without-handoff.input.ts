import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateNestedOneWithoutHandoffLinksInput } from '../csp-deescalation-request/csp-deescalation-request-create-nested-one-without-handoff-links.input';

@InputType()
export class CspShiftHandoffRequestCreateWithoutHandoffInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspDeescalationRequestCreateNestedOneWithoutHandoffLinksInput, {nullable:false})
    request!: CspDeescalationRequestCreateNestedOneWithoutHandoffLinksInput;
}
