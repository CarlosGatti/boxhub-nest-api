import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleIdempotencyCreateManyRevisionInput } from './csp-schedule-idempotency-create-many-revision.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleIdempotencyCreateManyRevisionInputEnvelope {

    @Field(() => [CspScheduleIdempotencyCreateManyRevisionInput], {nullable:false})
    @Type(() => CspScheduleIdempotencyCreateManyRevisionInput)
    data!: Array<CspScheduleIdempotencyCreateManyRevisionInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
