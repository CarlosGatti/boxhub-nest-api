import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementUpdateWithoutOriginalAssignmentInput } from './csp-schedule-replacement-update-without-original-assignment.input';

@InputType()
export class CspScheduleReplacementUpdateWithWhereUniqueWithoutOriginalAssignmentInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementUpdateWithoutOriginalAssignmentInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateWithoutOriginalAssignmentInput)
    data!: CspScheduleReplacementUpdateWithoutOriginalAssignmentInput;
}
