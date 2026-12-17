import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateWithoutAssignmentInput } from './csp-schedule-absence-create-without-assignment.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput } from './csp-schedule-absence-create-or-connect-without-assignment.input';
import { CspScheduleAbsenceUpsertWithWhereUniqueWithoutAssignmentInput } from './csp-schedule-absence-upsert-with-where-unique-without-assignment.input';
import { CspScheduleAbsenceCreateManyAssignmentInputEnvelope } from './csp-schedule-absence-create-many-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { CspScheduleAbsenceUpdateWithWhereUniqueWithoutAssignmentInput } from './csp-schedule-absence-update-with-where-unique-without-assignment.input';
import { CspScheduleAbsenceUpdateManyWithWhereWithoutAssignmentInput } from './csp-schedule-absence-update-many-with-where-without-assignment.input';
import { CspScheduleAbsenceScalarWhereInput } from './csp-schedule-absence-scalar-where.input';

@InputType()
export class CspScheduleAbsenceUncheckedUpdateManyWithoutAssignmentNestedInput {

    @Field(() => [CspScheduleAbsenceCreateWithoutAssignmentInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateWithoutAssignmentInput)
    create?: Array<CspScheduleAbsenceCreateWithoutAssignmentInput>;

    @Field(() => [CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput], {nullable:true})
    @Type(() => CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput)
    connectOrCreate?: Array<CspScheduleAbsenceCreateOrConnectWithoutAssignmentInput>;

    @Field(() => [CspScheduleAbsenceUpsertWithWhereUniqueWithoutAssignmentInput], {nullable:true})
    @Type(() => CspScheduleAbsenceUpsertWithWhereUniqueWithoutAssignmentInput)
    upsert?: Array<CspScheduleAbsenceUpsertWithWhereUniqueWithoutAssignmentInput>;

    @Field(() => CspScheduleAbsenceCreateManyAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateManyAssignmentInputEnvelope)
    createMany?: CspScheduleAbsenceCreateManyAssignmentInputEnvelope;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAbsenceUpdateWithWhereUniqueWithoutAssignmentInput], {nullable:true})
    @Type(() => CspScheduleAbsenceUpdateWithWhereUniqueWithoutAssignmentInput)
    update?: Array<CspScheduleAbsenceUpdateWithWhereUniqueWithoutAssignmentInput>;

    @Field(() => [CspScheduleAbsenceUpdateManyWithWhereWithoutAssignmentInput], {nullable:true})
    @Type(() => CspScheduleAbsenceUpdateManyWithWhereWithoutAssignmentInput)
    updateMany?: Array<CspScheduleAbsenceUpdateManyWithWhereWithoutAssignmentInput>;

    @Field(() => [CspScheduleAbsenceScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAbsenceScalarWhereInput)
    deleteMany?: Array<CspScheduleAbsenceScalarWhereInput>;
}
