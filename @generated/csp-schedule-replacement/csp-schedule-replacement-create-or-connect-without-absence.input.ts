import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateWithoutAbsenceInput } from './csp-schedule-replacement-create-without-absence.input';

@InputType()
export class CspScheduleReplacementCreateOrConnectWithoutAbsenceInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementCreateWithoutAbsenceInput, {nullable:false})
    @Type(() => CspScheduleReplacementCreateWithoutAbsenceInput)
    create!: CspScheduleReplacementCreateWithoutAbsenceInput;
}
