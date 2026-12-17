import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateWithoutOriginalAssignmentInput } from './csp-schedule-replacement-create-without-original-assignment.input';

@InputType()
export class CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementCreateWithoutOriginalAssignmentInput, {nullable:false})
    @Type(() => CspScheduleReplacementCreateWithoutOriginalAssignmentInput)
    create!: CspScheduleReplacementCreateWithoutOriginalAssignmentInput;
}
