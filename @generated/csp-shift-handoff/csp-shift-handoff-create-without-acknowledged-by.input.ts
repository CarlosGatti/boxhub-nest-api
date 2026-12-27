import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateNestedOneWithoutHandoffsInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-handoffs.input';
import { CspShiftHandoffRequestCreateNestedManyWithoutHandoffInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-create-nested-many-without-handoff.input';

@InputType()
export class CspShiftHandoffCreateWithoutAcknowledgedByInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    fromShiftCode!: string;

    @Field(() => String, {nullable:false})
    toShiftCode!: string;

    @Field(() => Date, {nullable:true})
    handoffAt?: Date | string;

    @Field(() => Date, {nullable:true})
    acknowledgedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutHandoffsInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutHandoffsInput;

    @Field(() => CspShiftHandoffRequestCreateNestedManyWithoutHandoffInput, {nullable:true})
    requestLinks?: CspShiftHandoffRequestCreateNestedManyWithoutHandoffInput;
}
