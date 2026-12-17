import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateWithoutAbsencesInput } from './csp-schedule-assignment-create-without-absences.input';

@InputType()
export class CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentCreateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutAbsencesInput)
    create!: CspScheduleAssignmentCreateWithoutAbsencesInput;
}
