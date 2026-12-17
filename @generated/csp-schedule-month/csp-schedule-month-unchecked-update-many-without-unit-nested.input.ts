import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthCreateWithoutUnitInput } from './csp-schedule-month-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateOrConnectWithoutUnitInput } from './csp-schedule-month-create-or-connect-without-unit.input';
import { CspScheduleMonthUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-month-upsert-with-where-unique-without-unit.input';
import { CspScheduleMonthCreateManyUnitInputEnvelope } from './csp-schedule-month-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';
import { CspScheduleMonthUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-month-update-with-where-unique-without-unit.input';
import { CspScheduleMonthUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-month-update-many-with-where-without-unit.input';
import { CspScheduleMonthScalarWhereInput } from './csp-schedule-month-scalar-where.input';

@InputType()
export class CspScheduleMonthUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleMonthCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleMonthCreateWithoutUnitInput)
    create?: Array<CspScheduleMonthCreateWithoutUnitInput>;

    @Field(() => [CspScheduleMonthCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleMonthCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleMonthCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleMonthUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleMonthUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleMonthUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleMonthCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleMonthCreateManyUnitInputEnvelope)
    createMany?: CspScheduleMonthCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleMonthWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>>;

    @Field(() => [CspScheduleMonthWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>>;

    @Field(() => [CspScheduleMonthWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>>;

    @Field(() => [CspScheduleMonthWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>>;

    @Field(() => [CspScheduleMonthUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleMonthUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleMonthUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleMonthUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleMonthUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleMonthUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleMonthScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleMonthScalarWhereInput)
    deleteMany?: Array<CspScheduleMonthScalarWhereInput>;
}
