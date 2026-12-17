import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleIdempotencyScalarWhereInput } from './csp-schedule-idempotency-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyUpdateManyMutationInput } from './csp-schedule-idempotency-update-many-mutation.input';

@InputType()
export class CspScheduleIdempotencyUpdateManyWithWhereWithoutRevisionInput {

    @Field(() => CspScheduleIdempotencyScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyScalarWhereInput)
    where!: CspScheduleIdempotencyScalarWhereInput;

    @Field(() => CspScheduleIdempotencyUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyUpdateManyMutationInput)
    data!: CspScheduleIdempotencyUpdateManyMutationInput;
}
