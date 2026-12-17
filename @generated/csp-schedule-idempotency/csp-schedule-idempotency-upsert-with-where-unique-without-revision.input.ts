import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyUpdateWithoutRevisionInput } from './csp-schedule-idempotency-update-without-revision.input';
import { CspScheduleIdempotencyCreateWithoutRevisionInput } from './csp-schedule-idempotency-create-without-revision.input';

@InputType()
export class CspScheduleIdempotencyUpsertWithWhereUniqueWithoutRevisionInput {

    @Field(() => CspScheduleIdempotencyWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>;

    @Field(() => CspScheduleIdempotencyUpdateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyUpdateWithoutRevisionInput)
    update!: CspScheduleIdempotencyUpdateWithoutRevisionInput;

    @Field(() => CspScheduleIdempotencyCreateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyCreateWithoutRevisionInput)
    create!: CspScheduleIdempotencyCreateWithoutRevisionInput;
}
