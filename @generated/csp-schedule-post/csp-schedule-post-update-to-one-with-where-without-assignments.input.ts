import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { Type } from 'class-transformer';
import { CspSchedulePostUpdateWithoutAssignmentsInput } from './csp-schedule-post-update-without-assignments.input';

@InputType()
export class CspSchedulePostUpdateToOneWithWhereWithoutAssignmentsInput {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;

    @Field(() => CspSchedulePostUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateWithoutAssignmentsInput)
    data!: CspSchedulePostUpdateWithoutAssignmentsInput;
}
