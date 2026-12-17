import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutAbsenceInput } from './csp-schedule-replacement-create-without-absence.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutAbsenceInput } from './csp-schedule-replacement-create-or-connect-without-absence.input';
import { CspScheduleReplacementUpsertWithWhereUniqueWithoutAbsenceInput } from './csp-schedule-replacement-upsert-with-where-unique-without-absence.input';
import { CspScheduleReplacementCreateManyAbsenceInputEnvelope } from './csp-schedule-replacement-create-many-absence-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { CspScheduleReplacementUpdateWithWhereUniqueWithoutAbsenceInput } from './csp-schedule-replacement-update-with-where-unique-without-absence.input';
import { CspScheduleReplacementUpdateManyWithWhereWithoutAbsenceInput } from './csp-schedule-replacement-update-many-with-where-without-absence.input';
import { CspScheduleReplacementScalarWhereInput } from './csp-schedule-replacement-scalar-where.input';

@InputType()
export class CspScheduleReplacementUncheckedUpdateManyWithoutAbsenceNestedInput {

    @Field(() => [CspScheduleReplacementCreateWithoutAbsenceInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutAbsenceInput)
    create?: Array<CspScheduleReplacementCreateWithoutAbsenceInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutAbsenceInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutAbsenceInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutAbsenceInput>;

    @Field(() => [CspScheduleReplacementUpsertWithWhereUniqueWithoutAbsenceInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpsertWithWhereUniqueWithoutAbsenceInput)
    upsert?: Array<CspScheduleReplacementUpsertWithWhereUniqueWithoutAbsenceInput>;

    @Field(() => CspScheduleReplacementCreateManyAbsenceInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyAbsenceInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyAbsenceInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementUpdateWithWhereUniqueWithoutAbsenceInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateWithWhereUniqueWithoutAbsenceInput)
    update?: Array<CspScheduleReplacementUpdateWithWhereUniqueWithoutAbsenceInput>;

    @Field(() => [CspScheduleReplacementUpdateManyWithWhereWithoutAbsenceInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateManyWithWhereWithoutAbsenceInput)
    updateMany?: Array<CspScheduleReplacementUpdateManyWithWhereWithoutAbsenceInput>;

    @Field(() => [CspScheduleReplacementScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleReplacementScalarWhereInput)
    deleteMany?: Array<CspScheduleReplacementScalarWhereInput>;
}
