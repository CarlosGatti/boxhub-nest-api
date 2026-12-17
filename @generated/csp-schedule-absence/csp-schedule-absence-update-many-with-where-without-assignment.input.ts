import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceScalarWhereInput } from './csp-schedule-absence-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceUpdateManyMutationInput } from './csp-schedule-absence-update-many-mutation.input';

@InputType()
export class CspScheduleAbsenceUpdateManyWithWhereWithoutAssignmentInput {

    @Field(() => CspScheduleAbsenceScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleAbsenceScalarWhereInput)
    where!: CspScheduleAbsenceScalarWhereInput;

    @Field(() => CspScheduleAbsenceUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateManyMutationInput)
    data!: CspScheduleAbsenceUpdateManyMutationInput;
}
