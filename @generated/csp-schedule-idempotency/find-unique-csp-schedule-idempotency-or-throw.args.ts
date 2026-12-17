import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspScheduleIdempotencyOrThrowArgs {

    @Field(() => CspScheduleIdempotencyWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>;
}
