import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutPublishedForMonthInput } from './csp-schedule-revision-update-without-published-for-month.input';

@InputType()
export class CspScheduleRevisionUpdateToOneWithWhereWithoutPublishedForMonthInput {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionUpdateWithoutPublishedForMonthInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutPublishedForMonthInput)
    data!: CspScheduleRevisionUpdateWithoutPublishedForMonthInput;
}
