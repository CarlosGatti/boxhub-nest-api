import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateWithoutUnitInput } from './csp-schedule-shift-template-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput } from './csp-schedule-shift-template-create-or-connect-without-unit.input';
import { CspScheduleShiftTemplateUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-shift-template-upsert-with-where-unique-without-unit.input';
import { CspScheduleShiftTemplateCreateManyUnitInputEnvelope } from './csp-schedule-shift-template-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { CspScheduleShiftTemplateUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-shift-template-update-with-where-unique-without-unit.input';
import { CspScheduleShiftTemplateUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-shift-template-update-many-with-where-without-unit.input';
import { CspScheduleShiftTemplateScalarWhereInput } from './csp-schedule-shift-template-scalar-where.input';

@InputType()
export class CspScheduleShiftTemplateUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleShiftTemplateCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateWithoutUnitInput)
    create?: Array<CspScheduleShiftTemplateCreateWithoutUnitInput>;

    @Field(() => [CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleShiftTemplateCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleShiftTemplateUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleShiftTemplateUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleShiftTemplateCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateManyUnitInputEnvelope)
    createMany?: CspScheduleShiftTemplateCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleShiftTemplateWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleShiftTemplateWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleShiftTemplateWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleShiftTemplateWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>>;

    @Field(() => [CspScheduleShiftTemplateUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleShiftTemplateUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleShiftTemplateUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleShiftTemplateUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleShiftTemplateScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleShiftTemplateScalarWhereInput)
    deleteMany?: Array<CspScheduleShiftTemplateScalarWhereInput>;
}
