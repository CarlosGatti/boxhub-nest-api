import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutIdempotencyKeysInput } from './csp-schedule-revision-create-without-idempotency-keys.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput } from './csp-schedule-revision-create-or-connect-without-idempotency-keys.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionCreateNestedOneWithoutIdempotencyKeysInput {

    @Field(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutIdempotencyKeysInput)
    create?: CspScheduleRevisionCreateWithoutIdempotencyKeysInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutIdempotencyKeysInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
