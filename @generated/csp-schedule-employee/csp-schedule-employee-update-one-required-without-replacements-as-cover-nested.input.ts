import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput } from './csp-schedule-employee-create-without-replacements-as-cover.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput } from './csp-schedule-employee-create-or-connect-without-replacements-as-cover.input';
import { CspScheduleEmployeeUpsertWithoutReplacementsAsCoverInput } from './csp-schedule-employee-upsert-without-replacements-as-cover.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { CspScheduleEmployeeUpdateToOneWithWhereWithoutReplacementsAsCoverInput } from './csp-schedule-employee-update-to-one-with-where-without-replacements-as-cover.input';

@InputType()
export class CspScheduleEmployeeUpdateOneRequiredWithoutReplacementsAsCoverNestedInput {

    @Field(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput)
    create?: CspScheduleEmployeeCreateWithoutReplacementsAsCoverInput;

    @Field(() => CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput)
    connectOrCreate?: CspScheduleEmployeeCreateOrConnectWithoutReplacementsAsCoverInput;

    @Field(() => CspScheduleEmployeeUpsertWithoutReplacementsAsCoverInput, {nullable:true})
    @Type(() => CspScheduleEmployeeUpsertWithoutReplacementsAsCoverInput)
    upsert?: CspScheduleEmployeeUpsertWithoutReplacementsAsCoverInput;

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeUpdateToOneWithWhereWithoutReplacementsAsCoverInput, {nullable:true})
    @Type(() => CspScheduleEmployeeUpdateToOneWithWhereWithoutReplacementsAsCoverInput)
    update?: CspScheduleEmployeeUpdateToOneWithWhereWithoutReplacementsAsCoverInput;
}
