import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentUpdateWithoutEmployeeInput } from './csp-schedule-assignment-update-without-employee.input';

@InputType()
export class CspScheduleAssignmentUpdateWithWhereUniqueWithoutEmployeeInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentUpdateWithoutEmployeeInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutEmployeeInput)
    data!: CspScheduleAssignmentUpdateWithoutEmployeeInput;
}
