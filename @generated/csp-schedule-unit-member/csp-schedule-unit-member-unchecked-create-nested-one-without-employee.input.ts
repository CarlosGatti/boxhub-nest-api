import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateWithoutEmployeeInput } from './csp-schedule-unit-member-create-without-employee.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput } from './csp-schedule-unit-member-create-or-connect-without-employee.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';

@InputType()
export class CspScheduleUnitMemberUncheckedCreateNestedOneWithoutEmployeeInput {

    @Field(() => CspScheduleUnitMemberCreateWithoutEmployeeInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateWithoutEmployeeInput)
    create?: CspScheduleUnitMemberCreateWithoutEmployeeInput;

    @Field(() => CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput)
    connectOrCreate?: CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput;

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;
}
