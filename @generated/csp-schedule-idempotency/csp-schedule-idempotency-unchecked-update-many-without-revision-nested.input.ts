import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleIdempotencyCreateWithoutRevisionInput } from './csp-schedule-idempotency-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput } from './csp-schedule-idempotency-create-or-connect-without-revision.input';
import { CspScheduleIdempotencyUpsertWithWhereUniqueWithoutRevisionInput } from './csp-schedule-idempotency-upsert-with-where-unique-without-revision.input';
import { CspScheduleIdempotencyCreateManyRevisionInputEnvelope } from './csp-schedule-idempotency-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleIdempotencyWhereUniqueInput } from './csp-schedule-idempotency-where-unique.input';
import { CspScheduleIdempotencyUpdateWithWhereUniqueWithoutRevisionInput } from './csp-schedule-idempotency-update-with-where-unique-without-revision.input';
import { CspScheduleIdempotencyUpdateManyWithWhereWithoutRevisionInput } from './csp-schedule-idempotency-update-many-with-where-without-revision.input';
import { CspScheduleIdempotencyScalarWhereInput } from './csp-schedule-idempotency-scalar-where.input';

@InputType()
export class CspScheduleIdempotencyUncheckedUpdateManyWithoutRevisionNestedInput {

    @Field(() => [CspScheduleIdempotencyCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyCreateWithoutRevisionInput)
    create?: Array<CspScheduleIdempotencyCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleIdempotencyCreateOrConnectWithoutRevisionInput>;

    @Field(() => [CspScheduleIdempotencyUpsertWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyUpsertWithWhereUniqueWithoutRevisionInput)
    upsert?: Array<CspScheduleIdempotencyUpsertWithWhereUniqueWithoutRevisionInput>;

    @Field(() => CspScheduleIdempotencyCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleIdempotencyCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleIdempotencyCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleIdempotencyWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>>;

    @Field(() => [CspScheduleIdempotencyWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>>;

    @Field(() => [CspScheduleIdempotencyWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>>;

    @Field(() => [CspScheduleIdempotencyWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleIdempotencyWhereUniqueInput, 'id' | 'unitId_key'>>;

    @Field(() => [CspScheduleIdempotencyUpdateWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyUpdateWithWhereUniqueWithoutRevisionInput)
    update?: Array<CspScheduleIdempotencyUpdateWithWhereUniqueWithoutRevisionInput>;

    @Field(() => [CspScheduleIdempotencyUpdateManyWithWhereWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyUpdateManyWithWhereWithoutRevisionInput)
    updateMany?: Array<CspScheduleIdempotencyUpdateManyWithWhereWithoutRevisionInput>;

    @Field(() => [CspScheduleIdempotencyScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleIdempotencyScalarWhereInput)
    deleteMany?: Array<CspScheduleIdempotencyScalarWhereInput>;
}
