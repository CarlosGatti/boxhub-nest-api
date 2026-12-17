import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyUpdateManyMutationInput } from './csp-schedule-idempotency-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyWhereInput } from './csp-schedule-idempotency-where.input';

@ArgsType()
export class UpdateManyCspScheduleIdempotencyArgs {

    @Field(() => CspScheduleIdempotencyUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyUpdateManyMutationInput)
    data!: CspScheduleIdempotencyUpdateManyMutationInput;

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereInput)
    where?: CspScheduleIdempotencyWhereInput;
}
