import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleIdempotencyCreateWithoutRevisionInput } from './csp-schedule-idempotency-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput } from './csp-schedule-idempotency-create-or-connect-without-revision.input';
import { CspScheduleIdempotencyCreateManyRevisionInputEnvelope } from './csp-schedule-idempotency-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';

@InputType()
export class CspScheduleIdempotencyUncheckedCreateNestedManyWithoutRevisionInput {

    @Field(() => [CspScheduleIdempotencyCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyCreateWithoutRevisionInput)
    create?: Array<CspScheduleIdempotencyCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput>;

    @Field(() => CspScheduleIdempotencyCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleIdempotencyCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleIdempotencyCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleIdempotencyWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>>;
}
