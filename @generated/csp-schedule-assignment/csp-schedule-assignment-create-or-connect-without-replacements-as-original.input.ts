import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-create-without-replacements-as-original.input';

@InputType()
export class CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput)
    create!: CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput;
}
