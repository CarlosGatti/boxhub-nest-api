import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateWithoutPublishedForMonthInput } from './csp-schedule-revision-update-without-published-for-month.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutPublishedForMonthInput } from './csp-schedule-revision-create-without-published-for-month.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionUpsertWithoutPublishedForMonthInput {

    @Field(() => CspScheduleRevisionUpdateWithoutPublishedForMonthInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutPublishedForMonthInput)
    update!: CspScheduleRevisionUpdateWithoutPublishedForMonthInput;

    @Field(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput)
    create!: CspScheduleRevisionCreateWithoutPublishedForMonthInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
