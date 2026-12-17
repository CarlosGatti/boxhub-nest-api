import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateWithoutEmployeeInput } from './csp-schedule-unit-member-create-without-employee.input';

@InputType()
export class CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput {

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => CspScheduleUnitMemberCreateWithoutEmployeeInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateWithoutEmployeeInput)
    create!: CspScheduleUnitMemberCreateWithoutEmployeeInput;
}
