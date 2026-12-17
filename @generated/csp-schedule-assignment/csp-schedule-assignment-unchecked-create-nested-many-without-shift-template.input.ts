import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutShiftTemplateInput } from './csp-schedule-assignment-create-without-shift-template.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput } from './csp-schedule-assignment-create-or-connect-without-shift-template.input';
import { CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope } from './csp-schedule-assignment-create-many-shift-template-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';

@InputType()
export class CspScheduleAssignmentUncheckedCreateNestedManyWithoutShiftTemplateInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutShiftTemplateInput)
    create?: Array<CspScheduleAssignmentCreateWithoutShiftTemplateInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput>;

    @Field(() => CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;
}
