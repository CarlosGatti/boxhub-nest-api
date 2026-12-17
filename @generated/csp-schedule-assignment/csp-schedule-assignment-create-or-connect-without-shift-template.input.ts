import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateWithoutShiftTemplateInput } from './csp-schedule-assignment-create-without-shift-template.input';

@InputType()
export class CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentCreateWithoutShiftTemplateInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutShiftTemplateInput)
    create!: CspScheduleAssignmentCreateWithoutShiftTemplateInput;
}
