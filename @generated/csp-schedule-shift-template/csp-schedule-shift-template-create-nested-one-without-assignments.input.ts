import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateWithoutAssignmentsInput } from './csp-schedule-shift-template-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput } from './csp-schedule-shift-template-create-or-connect-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';

@InputType()
export class CspScheduleShiftTemplateCreateNestedOneWithoutAssignmentsInput {

    @Field(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput)
    create?: CspScheduleShiftTemplateCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;
}
