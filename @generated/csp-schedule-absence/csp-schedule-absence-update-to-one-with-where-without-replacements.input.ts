import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceUpdateWithoutReplacementsInput } from './csp-schedule-absence-update-without-replacements.input';

@InputType()
export class CspScheduleAbsenceUpdateToOneWithWhereWithoutReplacementsInput {

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereInput)
    where?: CspScheduleAbsenceWhereInput;

    @Field(() => CspScheduleAbsenceUpdateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateWithoutReplacementsInput)
    data!: CspScheduleAbsenceUpdateWithoutReplacementsInput;
}
