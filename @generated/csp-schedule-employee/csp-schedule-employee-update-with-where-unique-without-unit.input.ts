import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeUpdateWithoutUnitInput } from './csp-schedule-employee-update-without-unit.input';

@InputType()
export class CspScheduleEmployeeUpdateWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateWithoutUnitInput)
    data!: CspScheduleEmployeeUpdateWithoutUnitInput;
}
