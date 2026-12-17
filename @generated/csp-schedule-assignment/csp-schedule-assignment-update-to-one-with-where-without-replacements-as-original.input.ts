import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-update-without-replacements-as-original.input';

@InputType()
export class CspScheduleAssignmentUpdateToOneWithWhereWithoutReplacementsAsOriginalInput {

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;

    @Field(() => CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput)
    data!: CspScheduleAssignmentUpdateWithoutReplacementsAsOriginalInput;
}
