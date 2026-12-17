import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutTeamInput } from './csp-schedule-employee-create-without-team.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutTeamInput } from './csp-schedule-employee-create-or-connect-without-team.input';
import { CspScheduleEmployeeCreateManyTeamInputEnvelope } from './csp-schedule-employee-create-many-team-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';

@InputType()
export class CspScheduleEmployeeUncheckedCreateNestedManyWithoutTeamInput {

    @Field(() => [CspScheduleEmployeeCreateWithoutTeamInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutTeamInput)
    create?: Array<CspScheduleEmployeeCreateWithoutTeamInput>;

    @Field(() => [CspScheduleEmployeeCreateOrConnectWithoutTeamInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutTeamInput)
    connectOrCreate?: Array<CspScheduleEmployeeCreateOrConnectWithoutTeamInput>;

    @Field(() => CspScheduleEmployeeCreateManyTeamInputEnvelope, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateManyTeamInputEnvelope)
    createMany?: CspScheduleEmployeeCreateManyTeamInputEnvelope;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;
}
