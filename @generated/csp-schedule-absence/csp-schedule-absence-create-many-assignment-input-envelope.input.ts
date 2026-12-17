import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateManyAssignmentInput } from './csp-schedule-absence-create-many-assignment.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAbsenceCreateManyAssignmentInputEnvelope {

    @Field(() => [CspScheduleAbsenceCreateManyAssignmentInput], {nullable:false})
    @Type(() => CspScheduleAbsenceCreateManyAssignmentInput)
    data!: Array<CspScheduleAbsenceCreateManyAssignmentInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
