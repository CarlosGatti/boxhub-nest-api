import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateNestedOneWithoutHandoffsInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-handoffs.input';
import { UserCreateNestedOneWithoutCspShiftHandoffsAcknowledgedInput } from '../user/user-create-nested-one-without-csp-shift-handoffs-acknowledged.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestCreateNestedManyWithoutHandoffInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-create-nested-many-without-handoff.input';

@InputType()
export class CspShiftHandoffCreateInput {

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

    @Field(() => UserCreateNestedOneWithoutCspShiftHandoffsAcknowledgedInput, {nullable:true})
    @Type(() => UserCreateNestedOneWithoutCspShiftHandoffsAcknowledgedInput)
    acknowledgedBy?: UserCreateNestedOneWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => CspShiftHandoffRequestCreateNestedManyWithoutHandoffInput, {nullable:true})
    requestLinks?: CspShiftHandoffRequestCreateNestedManyWithoutHandoffInput;
}
