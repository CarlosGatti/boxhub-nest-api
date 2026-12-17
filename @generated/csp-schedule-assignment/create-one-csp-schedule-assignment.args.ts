import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateInput } from './csp-schedule-assignment-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleAssignmentArgs {

    @Field(() => CspScheduleAssignmentCreateInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateInput)
    data!: CspScheduleAssignmentCreateInput;
}
