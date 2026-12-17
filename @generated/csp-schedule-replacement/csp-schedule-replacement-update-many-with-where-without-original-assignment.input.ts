import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementScalarWhereInput } from './csp-schedule-replacement-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementUpdateManyMutationInput } from './csp-schedule-replacement-update-many-mutation.input';

@InputType()
export class CspScheduleReplacementUpdateManyWithWhereWithoutOriginalAssignmentInput {

    @Field(() => CspScheduleReplacementScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleReplacementScalarWhereInput)
    where!: CspScheduleReplacementScalarWhereInput;

    @Field(() => CspScheduleReplacementUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateManyMutationInput)
    data!: CspScheduleReplacementUpdateManyMutationInput;
}
