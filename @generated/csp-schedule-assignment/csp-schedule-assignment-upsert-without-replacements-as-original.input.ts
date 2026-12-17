import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-update-without-replacements-as-original.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-create-without-replacements-as-original.input';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';

@InputType()
export class CspScheduleAssignmentUpsertWithoutReplacementsAsOriginalInput {

    @Field(() => CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput)
    update!: CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput)
    create!: CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;
}
