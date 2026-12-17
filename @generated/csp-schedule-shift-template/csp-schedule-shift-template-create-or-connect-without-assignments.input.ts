import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateWithoutAssignmentsInput } from './csp-schedule-shift-template-create-without-assignments.input';

@InputType()
export class CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput {

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput)
    create!: CspScheduleShiftTemplateCreateWithoutAssignmentsInput;
}
