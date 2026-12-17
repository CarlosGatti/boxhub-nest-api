import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutUnitInput } from './csp-schedule-employee-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutUnitInput } from './csp-schedule-employee-create-or-connect-without-unit.input';
import { CspScheduleEmployeeUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-employee-upsert-with-where-unique-without-unit.input';
import { CspScheduleEmployeeCreateManyUnitInputEnvelope } from './csp-schedule-employee-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { CspScheduleEmployeeUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-employee-update-with-where-unique-without-unit.input';
import { CspScheduleEmployeeUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-employee-update-many-with-where-without-unit.input';
import { CspScheduleEmployeeScalarWhereInput } from './csp-schedule-employee-scalar-where.input';

@InputType()
export class CspScheduleEmployeeUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleEmployeeCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutUnitInput)
    create?: Array<CspScheduleEmployeeCreateWithoutUnitInput>;

    @Field(() => [CspScheduleEmployeeCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleEmployeeCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleEmployeeUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleEmployeeUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleEmployeeUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleEmployeeCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateManyUnitInputEnvelope)
    createMany?: CspScheduleEmployeeCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleEmployeeUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleEmployeeUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleEmployeeUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleEmployeeUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleEmployeeUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleEmployeeScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleEmployeeScalarWhereInput)
    deleteMany?: Array<CspScheduleEmployeeScalarWhereInput>;
}
