import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionScalarWhereInput } from './csp-schedule-revision-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateManyMutationInput } from './csp-schedule-revision-update-many-mutation.input';

@InputType()
export class CspScheduleRevisionUpdateManyWithWhereWithoutParentRevisionInput {

    @Field(() => CspScheduleRevisionScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleRevisionScalarWhereInput)
    where!: CspScheduleRevisionScalarWhereInput;

    @Field(() => CspScheduleRevisionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateManyMutationInput)
    data!: CspScheduleRevisionUpdateManyMutationInput;
}
