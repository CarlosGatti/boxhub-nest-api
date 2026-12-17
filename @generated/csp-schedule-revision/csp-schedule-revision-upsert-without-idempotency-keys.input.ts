import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateWithoutIdempotencyKeysInput } from './csp-schedule-revision-update-without-idempotency-keys.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutIdempotencyKeysInput } from './csp-schedule-revision-create-without-idempotency-keys.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionUpsertWithoutIdempotencyKeysInput {

    @Field(() => CspScheduleRevisionUpdateWithoutIdempotencyKeysInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutIdempotencyKeysInput)
    update!: CspScheduleRevisionUpdateWithoutIdempotencyKeysInput;

    @Field(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput)
    create!: CspScheduleRevisionCreateWithoutIdempotencyKeysInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
