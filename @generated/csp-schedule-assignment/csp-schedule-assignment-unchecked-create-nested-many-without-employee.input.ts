import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutEmployeeInput } from './csp-schedule-assignment-create-without-employee.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput } from './csp-schedule-assignment-create-or-connect-without-employee.input';
import { CspScheduleAssignmentCreateManyEmployeeInputEnvelope } from './csp-schedule-assignment-create-many-employee-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';

@InputType()
export class CspScheduleAssignmentUncheckedCreateNestedManyWithoutEmployeeInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutEmployeeInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutEmployeeInput)
    create?: Array<CspScheduleAssignmentCreateWithoutEmployeeInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput>;

    @Field(() => CspScheduleAssignmentCreateManyEmployeeInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyEmployeeInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyEmployeeInputEnvelope;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;
}
