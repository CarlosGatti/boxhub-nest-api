import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostUpdateWithoutAssignmentsInput } from './csp-schedule-post-update-without-assignments.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateWithoutAssignmentsInput } from './csp-schedule-post-create-without-assignments.input';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';

@InputType()
export class CspSchedulePostUpsertWithoutAssignmentsInput {

    @Field(() => CspSchedulePostUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateWithoutAssignmentsInput)
    update!: CspSchedulePostUpdateWithoutAssignmentsInput;

    @Field(() => CspSchedulePostCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspSchedulePostCreateWithoutAssignmentsInput)
    create!: CspSchedulePostCreateWithoutAssignmentsInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;
}
