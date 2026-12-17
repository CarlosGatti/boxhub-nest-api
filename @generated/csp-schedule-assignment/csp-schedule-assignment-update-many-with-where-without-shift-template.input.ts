import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentScalarWhereInput } from './csp-schedule-assignment-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentUpdateManyMutationInput } from './csp-schedule-assignment-update-many-mutation.input';

@InputType()
export class CspScheduleAssignmentUpdateManyWithWhereWithoutShiftTemplateInput {

    @Field(() => CspScheduleAssignmentScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleAssignmentScalarWhereInput)
    where!: CspScheduleAssignmentScalarWhereInput;

    @Field(() => CspScheduleAssignmentUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateManyMutationInput)
    data!: CspScheduleAssignmentUpdateManyMutationInput;
}
