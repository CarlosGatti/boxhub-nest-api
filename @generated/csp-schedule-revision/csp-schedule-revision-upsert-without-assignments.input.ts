import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateWithoutAssignmentsInput } from './csp-schedule-revision-update-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutAssignmentsInput } from './csp-schedule-revision-create-without-assignments.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionUpsertWithoutAssignmentsInput {

    @Field(() => CspScheduleRevisionUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutAssignmentsInput)
    update!: CspScheduleRevisionUpdateWithoutAssignmentsInput;

    @Field(() => CspScheduleRevisionCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutAssignmentsInput)
    create!: CspScheduleRevisionCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
