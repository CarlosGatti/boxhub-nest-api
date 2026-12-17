import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleEmployeeWhereUniqueInput } from './csp-schedule-employee-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeCreateWithoutMemberInput } from './csp-schedule-employee-create-without-member.input';

@InputType()
export class CspScheduleEmployeeCreateOrConnectWithoutMemberInput {

    @Field(() => CspScheduleEmployeeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleEmployeeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleEmployeeWhereUniqueInput, 'id' | 'unitId_employeeNumber'>;

    @Field(() => CspScheduleEmployeeCreateWithoutMemberInput, {nullable:false})
    @Type(() => CspScheduleEmployeeCreateWithoutMemberInput)
    create!: CspScheduleEmployeeCreateWithoutMemberInput;
}
