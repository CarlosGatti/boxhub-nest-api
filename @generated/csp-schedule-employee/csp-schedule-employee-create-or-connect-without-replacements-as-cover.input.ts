import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput } from './csp-schedule-employee-create-without-replacements-as-cover.input';

@InputType()
export class CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput)
    create!: CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput;
}
