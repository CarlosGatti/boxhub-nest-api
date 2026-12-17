import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateWithoutAssignmentInput } from './csp-schedule-absence-create-without-assignment.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput } from './csp-schedule-absence-create-or-connect-without-assignment.input';
import { CspScheduleAbsenceCreateManyAssignmentInputEnvelope } from './csp-schedule-absence-create-many-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';

@InputType()
export class CspScheduleAbsenceUncheckedCreateNestedManyWithoutAssignmentInput {

    @Field(() => [CspScheduleAbsenceCreateWithoutAssignmentInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateWithoutAssignmentInput)
    create?: Array<CspScheduleAbsenceCreateWithoutAssignmentInput>;

    @Field(() => [CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput)
    connectOrCreate?: Array<CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput>;

    @Field(() => CspScheduleAbsenceCreateManyAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateManyAssignmentInputEnvelope)
    createMany?: CspScheduleAbsenceCreateManyAssignmentInputEnvelope;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;
}
