import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyWhereInput } from './csp-schedule-idempotency-where.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyOrderByWithRelationInput } from './csp-schedule-idempotency-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleIdempotencyScalarFieldEnum } from './csp-schedule-idempotency-scalar-field.enum';

@ArgsType()
export class FindFirstCspScheduleIdempotencyOrThrowArgs {

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereInput)
    where?: CspScheduleIdempotencyWhereInput;

    @Field(() => [CspScheduleIdempotencyOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleIdempotencyOrderByWithRelationInput>;

    @Field(() => CspScheduleIdempotencyWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspScheduleIdempotencyScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspScheduleIdempotencyScalarFieldEnum>;
}
