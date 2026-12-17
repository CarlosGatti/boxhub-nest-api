import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceUpdateWithoutReplacementsInput } from './csp-schedule-absence-update-without-replacements.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateWithoutReplacementsInput } from './csp-schedule-absence-create-without-replacements.input';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';

@InputType()
export class CspScheduleAbsenceUpsertWithoutReplacementsInput {

    @Field(() => CspScheduleAbsenceUpdateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateWithoutReplacementsInput)
    update!: CspScheduleAbsenceUpdateWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceCreateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleAbsenceCreateWithoutReplacementsInput)
    create!: CspScheduleAbsenceCreateWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereInput)
    where?: CspScheduleAbsenceWhereInput;
}
