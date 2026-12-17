import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutMonthsInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-months.input';
import { CspScheduleRevisionCreateNestedOneWithoutPublishedForMonthInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-published-for-month.input';

@InputType()
export class CspScheduleMonthCreateWithoutRevisionsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    year!: number;

    @Field(() => Int, {nullable:false})
    month!: number;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutMonthsInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutMonthsInput;

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutPublishedForMonthInput, {nullable:true})
    publishedRevision?: CspScheduleRevisionCreateNestedOneWithoutPublishedForMonthInput;
}
