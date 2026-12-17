import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateWithoutMemberInput } from './csp-schedule-employee-create-without-member.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateOrConnectWithoutMemberInput } from './csp-schedule-employee-create-or-connect-without-member.input';
import { CspScheduleEmployeeUpsertWithoutMemberInput } from './csp-schedule-employee-upsert-without-member.input';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { CspScheduleEmployeeUpdateToOneWithWhereWithoutMemberInput } from './csp-schedule-employee-update-to-one-with-where-without-member.input';

@InputType()
export class CspScheduleEmployeeUpdateOneWithoutMemberNestedInput {

    @Field(() => CspScheduleEmployeeCreateWithoutMemberInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateWithoutMemberInput)
    create?: CspScheduleEmployeeCreateWithoutMemberInput;

    @Field(() => CspScheduleEmployeeCreateOrConnectWithoutMemberInput, {nullable:true})
    @Type(() => CspScheduleEmployeeCreateOrConnectWithoutMemberInput)
    connectOrCreate?: CspScheduleEmployeeCreateOrConnectWithoutMemberInput;

    @Field(() => CspScheduleEmployeeUpsertWithoutMemberInput, {nullable:true})
    @Type(() => CspScheduleEmployeeUpsertWithoutMemberInput)
    upsert?: CspScheduleEmployeeUpsertWithoutMemberInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    disconnect?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereInput)
    delete?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeUpdateToOneWithWhereWithoutMemberInput, {nullable:true})
    @Type(() => CspScheduleEmployeeUpdateToOneWithWhereWithoutMemberInput)
    update?: CspScheduleEmployeeUpdateToOneWithWhereWithoutMemberInput;
}
