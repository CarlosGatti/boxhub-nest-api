import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateWithoutEmployeesInput } from './csp-schedule-team-create-without-employees.input';

@InputType()
export class CspScheduleTeamCreateOrConnectWithoutEmployeesInput {

    @Field(() => CspScheduleTeamWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleTeamCreateWithoutEmployeesInput, {nullable:false})
    @Type(() => CspScheduleTeamCreateWithoutEmployeesInput)
    create!: CspScheduleTeamCreateWithoutEmployeesInput;
}
