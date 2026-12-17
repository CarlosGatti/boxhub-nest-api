import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutScheduleCodesInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-schedule-codes.input';

@InputType()
export class CspScheduleCodeCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Boolean, {nullable:true})
    countsAsWork?: boolean;

    @Field(() => Boolean, {nullable:true})
    needsReview?: boolean;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutScheduleCodesInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutScheduleCodesInput;
}
