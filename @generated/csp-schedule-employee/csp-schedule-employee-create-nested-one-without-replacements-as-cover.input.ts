import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput } from './csp-schedule-employee-create-without-replacements-as-cover.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput } from './csp-schedule-employee-create-or-connect-without-replacements-as-cover.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';

@InputType()
export class CspScheduleEmployeeCreateNestedOneWithoutReplacementsAsCoverInput {

    @Field(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput)
    create?: CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput;

    @Field(() => CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput)
    connectOrCreate?: CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput;

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;
}
