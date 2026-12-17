import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutOriginalAssignmentInput } from './csp-schedule-replacement-create-without-original-assignment.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput } from './csp-schedule-replacement-create-or-connect-without-original-assignment.input';
import { CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope } from './csp-schedule-replacement-create-many-original-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';

@InputType()
export class CspScheduleReplacementUncheckedCreateNestedManyWithoutOriginalAssignmentInput {

    @Field(() => [CspScheduleReplacementCreateWithoutOriginalAssignmentInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutOriginalAssignmentInput)
    create?: Array<CspScheduleReplacementCreateWithoutOriginalAssignmentInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput>;

    @Field(() => CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;
}
