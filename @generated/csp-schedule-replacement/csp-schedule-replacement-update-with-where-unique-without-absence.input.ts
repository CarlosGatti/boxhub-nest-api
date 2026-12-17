import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementUpdateWithoutAbsenceInput } from './csp-schedule-replacement-update-without-absence.input';

@InputType()
export class CspScheduleReplacementUpdateWithWhereUniqueWithoutAbsenceInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementUpdateWithoutAbsenceInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateWithoutAbsenceInput)
    data!: CspScheduleReplacementUpdateWithoutAbsenceInput;
}
