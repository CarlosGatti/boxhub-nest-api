import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamCreateWithoutEmployeesInput } from './csp-schedule-team-create-without-employees.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateOrConnectWithoutEmployeesInput } from './csp-schedule-team-create-or-connect-without-employees.input';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';

@InputType()
export class CspScheduleTeamCreateNestedOneWithoutEmployeesInput {

    @Field(() => CspScheduleTeamCreateWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleTeamCreateWithoutEmployeesInput)
    create?: CspScheduleTeamCreateWithoutEmployeesInput;

    @Field(() => CspScheduleTeamCreateOrConnectWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleTeamCreateOrConnectWithoutEmployeesInput)
    connectOrCreate?: CspScheduleTeamCreateOrConnectWithoutEmployeesInput;

    @Field(() => CspScheduleTeamWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>;
}
