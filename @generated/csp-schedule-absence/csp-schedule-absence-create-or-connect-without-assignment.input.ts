import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateWithoutAssignmentInput } from './csp-schedule-absence-create-without-assignment.input';

@InputType()
export class CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput {

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAbsenceCreateWithoutAssignmentInput, {nullable:false})
    @Type(() => CspScheduleAbsenceCreateWithoutAssignmentInput)
    create!: CspScheduleAbsenceCreateWithoutAssignmentInput;
}
