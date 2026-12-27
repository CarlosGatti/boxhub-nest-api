import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateNestedOneWithoutRequestLinksInput } from '../csp-shift-handoff/csp-shift-handoff-create-nested-one-without-request-links.input';

@InputType()
export class CspShiftHandoffRequestCreateWithoutRequestInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspShiftHandoffCreateNestedOneWithoutRequestLinksInput, {nullable:false})
    handoff!: CspShiftHandoffCreateNestedOneWithoutRequestLinksInput;
}
