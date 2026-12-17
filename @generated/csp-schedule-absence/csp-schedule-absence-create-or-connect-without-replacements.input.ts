import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateWithoutReplacementsInput } from './csp-schedule-absence-create-without-replacements.input';

@InputType()
export class CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput {

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAbsenceCreateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleAbsenceCreateWithoutReplacementsInput)
    create!: CspScheduleAbsenceCreateWithoutReplacementsInput;
}
