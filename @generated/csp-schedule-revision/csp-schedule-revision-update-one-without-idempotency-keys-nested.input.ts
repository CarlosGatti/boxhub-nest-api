import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutIdempotencyKeysInput } from './csp-schedule-revision-create-without-idempotency-keys.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput } from './csp-schedule-revision-create-or-connect-without-idempotency-keys.input';
import { CspScheduleRevisionUpsertWithoutIdempotencyKeysInput } from './csp-schedule-revision-upsert-without-idempotency-keys.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateToOneWithWhereWithoutIdempotencyKeysInput } from './csp-schedule-revision-update-to-one-with-where-without-idempotency-keys.input';

@InputType()
export class CspScheduleRevisionUpdateOneWithoutIdempotencyKeysNestedInput {

    @Field(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput)
    create?: CspScheduleRevisionCreateWithoutIdempotencyKeysInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput;

    @Field(() => CspScheduleRevisionUpsertWithoutIdempotencyKeysInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithoutIdempotencyKeysInput)
    upsert?: CspScheduleRevisionUpsertWithoutIdempotencyKeysInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    disconnect?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    delete?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateToOneWithWhereWithoutIdempotencyKeysInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpdateToOneWithWhereWithoutIdempotencyKeysInput)
    update?: CspScheduleRevisionUpdateToOneWithWhereWithoutIdempotencyKeysInput;
}
