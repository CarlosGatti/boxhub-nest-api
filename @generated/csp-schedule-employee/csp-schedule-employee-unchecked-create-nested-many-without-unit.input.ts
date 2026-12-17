import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutUnitInput } from './csp-schedule-employee-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutUnitInput } from './csp-schedule-employee-create-or-connect-without-unit.input';
import { CspScheduleEmployeeCreateManyUnitInputEnvelope } from './csp-schedule-employee-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';

@InputType()
export class CspScheduleEmployeeUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleEmployeeCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutUnitInput)
    create?: Array<CspScheduleEmployeeCreateWithoutUnitInput>;

    @Field(() => [CspScheduleEmployeeCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleEmployeeCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleEmployeeCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateManyUnitInputEnvelope)
    createMany?: CspScheduleEmployeeCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;
}
