import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspScheduleEmployeeOrThrowArgs {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;
}
