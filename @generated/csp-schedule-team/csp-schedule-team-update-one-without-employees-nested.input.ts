import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamCreateWithoutEmployeesInput } from './csp-schedule-team-create-without-employees.input';
import { Type } from 'class-transformer';
import { CspScheduleTeamCreateOrConnectWithoutEmployeesInput } from './csp-schedule-team-create-or-connect-without-employees.input';
import { CspScheduleTeamUpsertWithoutEmployeesInput } from './csp-schedule-team-upsert-without-employees.input';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleTeamWhereUniqueInput } from './csp-schedule-team-where-unique.input';
import { CspScheduleTeamUpdateToOneWithWhereWithoutEmployeesInput } from './csp-schedule-team-update-to-one-with-where-without-employees.input';

@InputType()
export class CspScheduleTeamUpdateOneWithoutEmployeesNestedInput {

    @Field(() => CspScheduleTeamCreateWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleTeamCreateWithoutEmployeesInput)
    create?: CspScheduleTeamCreateWithoutEmployeesInput;

    @Field(() => CspScheduleTeamCreateOrConnectWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleTeamCreateOrConnectWithoutEmployeesInput)
    connectOrCreate?: CspScheduleTeamCreateOrConnectWithoutEmployeesInput;

    @Field(() => CspScheduleTeamUpsertWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleTeamUpsertWithoutEmployeesInput)
    upsert?: CspScheduleTeamUpsertWithoutEmployeesInput;

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereInput)
    disconnect?: CspScheduleTeamWhereInput;

    @Field(() => CspScheduleTeamWhereInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereInput)
    delete?: CspScheduleTeamWhereInput;

    @Field(() => CspScheduleTeamWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleTeamWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleTeamWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleTeamUpdateToOneWithWhereWithoutEmployeesInput, {nullable:true})
    @Type(() => CspScheduleTeamUpdateToOneWithWhereWithoutEmployeesInput)
    update?: CspScheduleTeamUpdateToOneWithWhereWithoutEmployeesInput;
}
