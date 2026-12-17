import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateWithoutEmployeeInput } from './csp-schedule-unit-member-create-without-employee.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput } from './csp-schedule-unit-member-create-or-connect-without-employee.input';
import { CspScheduleUnitMemberUpsertWithoutEmployeeInput } from './csp-schedule-unit-member-upsert-without-employee.input';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { CspScheduleUnitMemberUpdateToOneWithWhereWithoutEmployeeInput } from './csp-schedule-unit-member-update-to-one-with-where-without-employee.input';

@InputType()
export class CspScheduleUnitMemberUncheckedUpdateOneWithoutEmployeeNestedInput {

    @Field(() => CspScheduleUnitMemberCreateWithoutEmployeeInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateWithoutEmployeeInput)
    create?: CspScheduleUnitMemberCreateWithoutEmployeeInput;

    @Field(() => CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput)
    connectOrCreate?: CspScheduleUnitMemberCreateOrConnectWithoutEmployeeInput;

    @Field(() => CspScheduleUnitMemberUpsertWithoutEmployeeInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberUpsertWithoutEmployeeInput)
    upsert?: CspScheduleUnitMemberUpsertWithoutEmployeeInput;

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    disconnect?: CspScheduleUnitMemberWhereInput;

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    delete?: CspScheduleUnitMemberWhereInput;

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => CspScheduleUnitMemberUpdateToOneWithWhereWithoutEmployeeInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberUpdateToOneWithWhereWithoutEmployeeInput)
    update?: CspScheduleUnitMemberUpdateToOneWithWhereWithoutEmployeeInput;
}
