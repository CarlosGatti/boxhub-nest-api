import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentUpdateWithoutShiftTemplateInput } from './csp-schedule-assignment-update-without-shift-template.input';
import { CspScheduleAssignmentCreateWithoutShiftTemplateInput } from './csp-schedule-assignment-create-without-shift-template.input';

@InputType()
export class CspScheduleAssignmentUpsertWithWhereUniqueWithoutShiftTemplateInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentUpdateWithoutShiftTemplateInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutShiftTemplateInput)
    update!: CspScheduleAssignmentUpdateWithoutShiftTemplateInput;

    @Field(() => CspScheduleAssignmentCreateWithoutShiftTemplateInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutShiftTemplateInput)
    create!: CspScheduleAssignmentCreateWithoutShiftTemplateInput;
}
