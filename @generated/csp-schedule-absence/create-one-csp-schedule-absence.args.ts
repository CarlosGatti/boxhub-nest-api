import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateInput } from './csp-schedule-absence-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleAbsenceArgs {

    @Field(() => CspScheduleAbsenceCreateInput, {nullable:false})
    @Type(() => CspScheduleAbsenceCreateInput)
    data!: CspScheduleAbsenceCreateInput;
}
