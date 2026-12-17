import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceUpdateWithoutAssignmentInput } from './csp-schedule-absence-update-without-assignment.input';

@InputType()
export class CspScheduleAbsenceUpdateWithWhereUniqueWithoutAssignmentInput {

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAbsenceUpdateWithoutAssignmentInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateWithoutAssignmentInput)
    data!: CspScheduleAbsenceUpdateWithoutAssignmentInput;
}
