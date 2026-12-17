import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutAbsencesInput } from './csp-schedule-revision-update-without-absences.input';

@InputType()
export class CspScheduleRevisionUpdateToOneWithWhereWithoutAbsencesInput {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionUpdateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutAbsencesInput)
    data!: CspScheduleRevisionUpdateWithoutAbsencesInput;
}
