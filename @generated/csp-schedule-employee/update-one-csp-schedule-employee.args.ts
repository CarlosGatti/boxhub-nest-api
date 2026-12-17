import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleEmployeeUpdateInput } from './csp-schedule-employee-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleEmployeeArgs {

    @Field(() => CspScheduleEmployeeUpdateInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateInput)
    data!: CspScheduleEmployeeUpdateInput;

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;
}
