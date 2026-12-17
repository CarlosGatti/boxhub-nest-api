import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutMemberInput } from './csp-schedule-employee-create-without-member.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutMemberInput } from './csp-schedule-employee-create-or-connect-without-member.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';

@InputType()
export class CspScheduleEmployeeCreateNestedOneWithoutMemberInput {

    @Field(() => CspScheduleEmployeeCreateWithoutMemberInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutMemberInput)
    create?: CspScheduleEmployeeCreateWithoutMemberInput;

    @Field(() => CspScheduleEmployeeCreateOrConnectWithoutMemberInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutMemberInput)
    connectOrCreate?: CspScheduleEmployeeCreateOrConnectWithoutMemberInput;

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;
}
