import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateWithoutActorInput } from './csp-schedule-audit-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventCreateOrConnectWithoutActorInput } from './csp-schedule-audit-event-create-or-connect-without-actor.input';
import { CspScheduleAuditEventUpsertWithWhereUniqueWithoutActorInput } from './csp-schedule-audit-event-upsert-with-where-unique-without-actor.input';
import { CspScheduleAuditEventCreateManyActorInputEnvelope } from './csp-schedule-audit-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { CspScheduleAuditEventUpdateWithWhereUniqueWithoutActorInput } from './csp-schedule-audit-event-update-with-where-unique-without-actor.input';
import { CspScheduleAuditEventUpdateManyWithWhereWithoutActorInput } from './csp-schedule-audit-event-update-many-with-where-without-actor.input';
import { CspScheduleAuditEventScalarWhereInput } from './csp-schedule-audit-event-scalar-where.input';

@InputType()
export class CspScheduleAuditEventUncheckedUpdateManyWithoutActorNestedInput {

    @Field(() => [CspScheduleAuditEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateWithoutActorInput)
    create?: Array<CspScheduleAuditEventCreateWithoutActorInput>;

    @Field(() => [CspScheduleAuditEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspScheduleAuditEventCreateOrConnectWithoutActorInput>;

    @Field(() => [CspScheduleAuditEventUpsertWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspScheduleAuditEventUpsertWithWhereUniqueWithoutActorInput)
    upsert?: Array<CspScheduleAuditEventUpsertWithWhereUniqueWithoutActorInput>;

    @Field(() => CspScheduleAuditEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAuditEventCreateManyActorInputEnvelope)
    createMany?: CspScheduleAuditEventCreateManyActorInputEnvelope;

    @Field(() => [CspScheduleAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAuditEventUpdateWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspScheduleAuditEventUpdateWithWhereUniqueWithoutActorInput)
    update?: Array<CspScheduleAuditEventUpdateWithWhereUniqueWithoutActorInput>;

    @Field(() => [CspScheduleAuditEventUpdateManyWithWhereWithoutActorInput], {nullable:true})
    @Type(() => CspScheduleAuditEventUpdateManyWithWhereWithoutActorInput)
    updateMany?: Array<CspScheduleAuditEventUpdateManyWithWhereWithoutActorInput>;

    @Field(() => [CspScheduleAuditEventScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAuditEventScalarWhereInput)
    deleteMany?: Array<CspScheduleAuditEventScalarWhereInput>;
}
