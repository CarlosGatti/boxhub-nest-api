import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleCodeScalarWhereInput } from './csp-schedule-code-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeUpdateManyMutationInput } from './csp-schedule-code-update-many-mutation.input';

@InputType()
export class CspScheduleCodeUpdateManyWithWhereWithoutUnitInput {

    @Field(() => CspScheduleCodeScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleCodeScalarWhereInput)
    where!: CspScheduleCodeScalarWhereInput;

    @Field(() => CspScheduleCodeUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleCodeUpdateManyMutationInput)
    data!: CspScheduleCodeUpdateManyMutationInput;
}
