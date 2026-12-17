import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyUpdateInput } from './csp-schedule-idempotency-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleIdempotencyArgs {

    @Field(() => CspScheduleIdempotencyUpdateInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyUpdateInput)
    data!: CspScheduleIdempotencyUpdateInput;

    @Field(() => CspScheduleIdempotencyWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>;
}
