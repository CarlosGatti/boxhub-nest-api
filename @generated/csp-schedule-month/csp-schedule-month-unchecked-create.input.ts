import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionUncheckedCreateNestedManyWithoutScheduleMonthInput } from '../csp-schedule-revision/csp-schedule-revision-unchecked-create-nested-many-without-schedule-month.input';

@InputType()
export class CspScheduleMonthUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => Int, {nullable:false})
    year!: number;

    @Field(() => Int, {nullable:false})
    month!: number;

    @Field(() => String, {nullable:true})
    publishedRevisionId?: string;

    @Field(() => CspScheduleRevisionUncheckedCreateNestedManyWithoutScheduleMonthInput, {nullable:true})
    revisions?: CspScheduleRevisionUncheckedCreateNestedManyWithoutScheduleMonthInput;
}
