import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutEmployeeInput } from './csp-schedule-assignment-create-without-employee.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput } from './csp-schedule-assignment-create-or-connect-without-employee.input';
import { CspScheduleAssignmentUpsertWithWhereUniqueWithoutEmployeeInput } from './csp-schedule-assignment-upsert-with-where-unique-without-employee.input';
import { CspScheduleAssignmentCreateManyEmployeeInputEnvelope } from './csp-schedule-assignment-create-many-employee-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { CspScheduleAssignmentUpdateWithWhereUniqueWithoutEmployeeInput } from './csp-schedule-assignment-update-with-where-unique-without-employee.input';
import { CspScheduleAssignmentUpdateManyWithWhereWithoutEmployeeInput } from './csp-schedule-assignment-update-many-with-where-without-employee.input';
import { CspScheduleAssignmentScalarWhereInput } from './csp-schedule-assignment-scalar-where.input';

@InputType()
export class CspScheduleAssignmentUncheckedUpdateManyWithoutEmployeeNestedInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutEmployeeInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutEmployeeInput)
    create?: Array<CspScheduleAssignmentCreateWithoutEmployeeInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutEmployeeInput>;

    @Field(() => [CspScheduleAssignmentUpsertWithWhereUniqueWithoutEmployeeInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpsertWithWhereUniqueWithoutEmployeeInput)
    upsert?: Array<CspScheduleAssignmentUpsertWithWhereUniqueWithoutEmployeeInput>;

    @Field(() => CspScheduleAssignmentCreateManyEmployeeInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyEmployeeInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyEmployeeInputEnvelope;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentUpdateWithWhereUniqueWithoutEmployeeInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateWithWhereUniqueWithoutEmployeeInput)
    update?: Array<CspScheduleAssignmentUpdateWithWhereUniqueWithoutEmployeeInput>;

    @Field(() => [CspScheduleAssignmentUpdateManyWithWhereWithoutEmployeeInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateManyWithWhereWithoutEmployeeInput)
    updateMany?: Array<CspScheduleAssignmentUpdateManyWithWhereWithoutEmployeeInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAssignmentScalarWhereInput)
    deleteMany?: Array<CspScheduleAssignmentScalarWhereInput>;
}
