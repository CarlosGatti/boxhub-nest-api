import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffRequestUncheckedCreateNestedManyWithoutHandoffInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-unchecked-create-nested-many-without-handoff.input';

@InputType()
export class CspShiftHandoffUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    fromShiftCode!: string;

    @Field(() => String, {nullable:false})
    toShiftCode!: string;

    @Field(() => Date, {nullable:true})
    handoffAt?: Date | string;

    @Field(() => Int, {nullable:true})
    acknowledgedByUserId?: number;

    @Field(() => Date, {nullable:true})
    acknowledgedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspShiftHandoffRequestUncheckedCreateNestedManyWithoutHandoffInput, {nullable:true})
    requestLinks?: CspShiftHandoffRequestUncheckedCreateNestedManyWithoutHandoffInput;
}
