import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateWithoutAssignmentsInput } from './csp-schedule-shift-template-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput } from './csp-schedule-shift-template-create-or-connect-without-assignments.input';
import { CspScheduleShiftTemplateUpsertWithoutAssignmentsInput } from './csp-schedule-shift-template-upsert-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { CspScheduleShiftTemplateUpdateToOneWithWhereWithoutAssignmentsInput } from './csp-schedule-shift-template-update-to-one-with-where-without-assignments.input';

@InputType()
export class CspScheduleShiftTemplateUpdateOneRequiredWithoutAssignmentsNestedInput {

    @Field(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateWithoutAssignmentsInput)
    create?: CspScheduleShiftTemplateCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspScheduleShiftTemplateCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateUpsertWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateUpsertWithoutAssignmentsInput)
    upsert?: CspScheduleShiftTemplateUpsertWithoutAssignmentsInput;

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleShiftTemplateUpdateToOneWithWhereWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateUpdateToOneWithWhereWithoutAssignmentsInput)
    update?: CspScheduleShiftTemplateUpdateToOneWithWhereWithoutAssignmentsInput;
}
