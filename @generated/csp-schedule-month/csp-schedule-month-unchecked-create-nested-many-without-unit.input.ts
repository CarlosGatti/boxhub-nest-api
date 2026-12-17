import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthCreateWithoutUnitInput } from './csp-schedule-month-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleMonthCreateOrConnectWithoutUnitInput } from './csp-schedule-month-create-or-connect-without-unit.input';
import { CspScheduleMonthCreateManyUnitInputEnvelope } from './csp-schedule-month-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleMonthWhereUniqueInput } from './csp-schedule-month-where-unique.input';

@InputType()
export class CspScheduleMonthUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleMonthCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleMonthCreateWithoutUnitInput)
    create?: Array<CspScheduleMonthCreateWithoutUnitInput>;

    @Field(() => [CspScheduleMonthCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleMonthCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleMonthCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleMonthCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleMonthCreateManyUnitInputEnvelope)
    createMany?: CspScheduleMonthCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleMonthWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleMonthWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleMonthWhereUniqueInput, 'id' | 'publishedRevisionId' | 'unitId_year_month'>>;
}
