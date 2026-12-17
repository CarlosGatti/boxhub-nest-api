import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateWithoutAbsencesInput } from './csp-schedule-revision-update-without-absences.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutAbsencesInput } from './csp-schedule-revision-create-without-absences.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionUpsertWithoutAbsencesInput {

    @Field(() => CspScheduleRevisionUpdateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutAbsencesInput)
    update!: CspScheduleRevisionUpdateWithoutAbsencesInput;

    @Field(() => CspScheduleRevisionCreateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutAbsencesInput)
    create!: CspScheduleRevisionCreateWithoutAbsencesInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
