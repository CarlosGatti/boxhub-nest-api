import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyCreateInput } from './csp-schedule-idempotency-create.input';
import { CspScheduleIdempotencyUpdateInput } from './csp-schedule-idempotency-update.input';

@ArgsType()
export class UpsertOneCspScheduleIdempotencyArgs {

    @Field(() => CspScheduleIdempotencyWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>;

    @Field(() => CspScheduleIdempotencyCreateInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyCreateInput)
    create!: CspScheduleIdempotencyCreateInput;

    @Field(() => CspScheduleIdempotencyUpdateInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyUpdateInput)
    update!: CspScheduleIdempotencyUpdateInput;
}
