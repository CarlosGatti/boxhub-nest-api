import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateInput } from './csp-schedule-employee-create.input';
import { CspScheduleEmployeeUpdateInput } from './csp-schedule-employee-update.input';

@ArgsType()
export class UpsertOneCspScheduleEmployeeArgs {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeCreateInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateInput)
    create!: CspScheduleEmployeeCreateInput;

    @Field(() => CspScheduleEmployeeUpdateInput, {nullable:false})
    @Type(() => CspScheduleEmployeeUpdateInput)
    update!: CspScheduleEmployeeUpdateInput;
}
