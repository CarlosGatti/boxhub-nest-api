import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutShiftTemplateInput } from './csp-schedule-assignment-create-without-shift-template.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput } from './csp-schedule-assignment-create-or-connect-without-shift-template.input';
import { CspScheduleAssignmentUpsertWithWhereUniqueWithoutShiftTemplateInput } from './csp-schedule-assignment-upsert-with-where-unique-without-shift-template.input';
import { CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope } from './csp-schedule-assignment-create-many-shift-template-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { CspScheduleAssignmentUpdateWithWhereUniqueWithoutShiftTemplateInput } from './csp-schedule-assignment-update-with-where-unique-without-shift-template.input';
import { CspScheduleAssignmentUpdateManyWithWhereWithoutShiftTemplateInput } from './csp-schedule-assignment-update-many-with-where-without-shift-template.input';
import { CspScheduleAssignmentScalarWhereInput } from './csp-schedule-assignment-scalar-where.input';

@InputType()
export class CspScheduleAssignmentUncheckedUpdateManyWithoutShiftTemplateNestedInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutShiftTemplateInput)
    create?: Array<CspScheduleAssignmentCreateWithoutShiftTemplateInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutShiftTemplateInput>;

    @Field(() => [CspScheduleAssignmentUpsertWithWhereUniqueWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpsertWithWhereUniqueWithoutShiftTemplateInput)
    upsert?: Array<CspScheduleAssignmentUpsertWithWhereUniqueWithoutShiftTemplateInput>;

    @Field(() => CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyShiftTemplateInputEnvelope;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentUpdateWithWhereUniqueWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateWithWhereUniqueWithoutShiftTemplateInput)
    update?: Array<CspScheduleAssignmentUpdateWithWhereUniqueWithoutShiftTemplateInput>;

    @Field(() => [CspScheduleAssignmentUpdateManyWithWhereWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateManyWithWhereWithoutShiftTemplateInput)
    updateMany?: Array<CspScheduleAssignmentUpdateManyWithWhereWithoutShiftTemplateInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAssignmentScalarWhereInput)
    deleteMany?: Array<CspScheduleAssignmentScalarWhereInput>;
}
