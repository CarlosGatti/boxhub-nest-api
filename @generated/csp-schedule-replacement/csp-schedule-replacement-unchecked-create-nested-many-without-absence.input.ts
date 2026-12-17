import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutAbsenceInput } from './csp-schedule-replacement-create-without-absence.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutAbsenceInput } from './csp-schedule-replacement-create-or-connect-without-absence.input';
import { CspScheduleReplacementCreateManyAbsenceInputEnvelope } from './csp-schedule-replacement-create-many-absence-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';

@InputType()
export class CspScheduleReplacementUncheckedCreateNestedManyWithoutAbsenceInput {

    @Field(() => [CspScheduleReplacementCreateWithoutAbsenceInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutAbsenceInput)
    create?: Array<CspScheduleReplacementCreateWithoutAbsenceInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutAbsenceInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutAbsenceInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutAbsenceInput>;

    @Field(() => CspScheduleReplacementCreateManyAbsenceInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyAbsenceInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyAbsenceInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;
}
