import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostScalarWhereInput } from './csp-schedule-post-scalar-where.input';
import { Type } from 'class-transformer';
import { CspSchedulePostUpdateManyMutationInput } from './csp-schedule-post-update-many-mutation.input';

@InputType()
export class CspSchedulePostUpdateManyWithWhereWithoutUnitInput {

    @Field(() => CspSchedulePostScalarWhereInput, {nullable:false})
    @Type(() => CspSchedulePostScalarWhereInput)
    where!: CspSchedulePostScalarWhereInput;

    @Field(() => CspSchedulePostUpdateManyMutationInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateManyMutationInput)
    data!: CspSchedulePostUpdateManyMutationInput;
}
