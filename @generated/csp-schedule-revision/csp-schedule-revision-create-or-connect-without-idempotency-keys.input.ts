import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutIdempotencyKeysInput } from './csp-schedule-revision-create-without-idempotency-keys.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput)
    create!: CspScheduleRevisionCreateWithoutIdempotencyKeysInput;
}
