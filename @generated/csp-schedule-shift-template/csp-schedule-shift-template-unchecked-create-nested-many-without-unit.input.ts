import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateWithoutUnitInput } from './csp-schedule-shift-template-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput } from './csp-schedule-shift-template-create-or-connect-without-unit.input';
import { CspScheduleShiftTemplateCreateManyUnitInputEnvelope } from './csp-schedule-shift-template-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';

@InputType()
export class CspScheduleShiftTemplateUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleShiftTemplateCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateWithoutUnitInput)
    create?: Array<CspScheduleShiftTemplateCreateWithoutUnitInput>;

    @Field(() => [CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleShiftTemplateCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateManyUnitInputEnvelope)
    createMany?: CspScheduleShiftTemplateCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleShiftTemplateWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>>;
}
