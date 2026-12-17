import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutAssignmentsInput } from './csp-schedule-revision-update-without-assignments.input';

@InputType()
export class CspScheduleRevisionUpdateToOneWithWhereWithoutAssignmentsInput {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutAssignmentsInput)
    data!: CspScheduleRevisionUpdateWithoutAssignmentsInput;
}
