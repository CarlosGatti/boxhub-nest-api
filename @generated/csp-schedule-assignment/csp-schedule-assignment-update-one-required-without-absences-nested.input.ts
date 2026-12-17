import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutAbsencesInput } from './csp-schedule-assignment-create-without-absences.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput } from './csp-schedule-assignment-create-or-connect-without-absences.input';
import { CspScheduleAssignmentUpsertWithoutAbsencesInput } from './csp-schedule-assignment-upsert-without-absences.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { CspScheduleAssignmentUpdateToOneWithWhereWithoutAbsencesInput } from './csp-schedule-assignment-update-to-one-with-where-without-absences.input';

@InputType()
export class CspScheduleAssignmentUpdateOneRequiredWithoutAbsencesNestedInput {

    @Field(() => CspScheduleAssignmentCreateWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutAbsencesInput)
    create?: CspScheduleAssignmentCreateWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput)
    connectOrCreate?: CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentUpsertWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleAssignmentUpsertWithoutAbsencesInput)
    upsert?: CspScheduleAssignmentUpsertWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentUpdateToOneWithWhereWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateToOneWithWhereWithoutAbsencesInput)
    update?: CspScheduleAssignmentUpdateToOneWithWhereWithoutAbsencesInput;
}
