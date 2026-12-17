import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutAbsencesInput } from './csp-schedule-assignment-create-without-absences.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput } from './csp-schedule-assignment-create-or-connect-without-absences.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';

@InputType()
export class CspScheduleAssignmentCreateNestedOneWithoutAbsencesInput {

    @Field(() => CspScheduleAssignmentCreateWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutAbsencesInput)
    create?: CspScheduleAssignmentCreateWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput)
    connectOrCreate?: CspScheduleAssignmentCreateOrConnectWithoutAbsencesInput;

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;
}
