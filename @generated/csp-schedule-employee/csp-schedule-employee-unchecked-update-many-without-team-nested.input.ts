import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutTeamInput } from './csp-schedule-employee-create-without-team.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutTeamInput } from './csp-schedule-employee-create-or-connect-without-team.input';
import { CspScheduleEmployeeUpsertWithWhereUniqueWithoutTeamInput } from './csp-schedule-employee-upsert-with-where-unique-without-team.input';
import { CspScheduleEmployeeCreateManyTeamInputEnvelope } from './csp-schedule-employee-create-many-team-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { CspScheduleEmployeeUpdateWithWhereUniqueWithoutTeamInput } from './csp-schedule-employee-update-with-where-unique-without-team.input';
import { CspScheduleEmployeeUpdateManyWithWhereWithoutTeamInput } from './csp-schedule-employee-update-many-with-where-without-team.input';
import { CspScheduleEmployeeScalarWhereInput } from './csp-schedule-employee-scalar-where.input';

@InputType()
export class CspScheduleEmployeeUncheckedUpdateManyWithoutTeamNestedInput {

    @Field(() => [CspScheduleEmployeeCreateWithoutTeamInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutTeamInput)
    create?: Array<CspScheduleEmployeeCreateWithoutTeamInput>;

    @Field(() => [CspScheduleEmployeeCreateOrConnectWithoutTeamInput], {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutTeamInput)
    connectOrCreate?: Array<CspScheduleEmployeeCreateOrConnectWithoutTeamInput>;

    @Field(() => [CspScheduleEmployeeUpsertWithWhereUniqueWithoutTeamInput], {nullable:true})
    @Type(() => CspScheduleEmployeeUpsertWithWhereUniqueWithoutTeamInput)
    upsert?: Array<CspScheduleEmployeeUpsertWithWhereUniqueWithoutTeamInput>;

    @Field(() => CspScheduleEmployeeCreateManyTeamInputEnvelope, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateManyTeamInputEnvelope)
    createMany?: CspScheduleEmployeeCreateManyTeamInputEnvelope;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>>;

    @Field(() => [CspScheduleEmployeeUpdateWithWhereUniqueWithoutTeamInput], {nullable:true})
    @Type(() => CspScheduleEmployeeUpdateWithWhereUniqueWithoutTeamInput)
    update?: Array<CspScheduleEmployeeUpdateWithWhereUniqueWithoutTeamInput>;

    @Field(() => [CspScheduleEmployeeUpdateManyWithWhereWithoutTeamInput], {nullable:true})
    @Type(() => CspScheduleEmployeeUpdateManyWithWhereWithoutTeamInput)
    updateMany?: Array<CspScheduleEmployeeUpdateManyWithWhereWithoutTeamInput>;

    @Field(() => [CspScheduleEmployeeScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleEmployeeScalarWhereInput)
    deleteMany?: Array<CspScheduleEmployeeScalarWhereInput>;
}
