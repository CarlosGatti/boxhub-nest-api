import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateWithoutRevisionInput } from './csp-schedule-audit-event-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventCreateOrConnectWithoutRevisionInput } from './csp-schedule-audit-event-create-or-connect-without-revision.input';
import { CspScheduleAuditEventUpsertWithWhereUniqueWithoutRevisionInput } from './csp-schedule-audit-event-upsert-with-where-unique-without-revision.input';
import { CspScheduleAuditEventCreateManyRevisionInputEnvelope } from './csp-schedule-audit-event-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { CspScheduleAuditEventUpdateWithWhereUniqueWithoutRevisionInput } from './csp-schedule-audit-event-update-with-where-unique-without-revision.input';
import { CspScheduleAuditEventUpdateManyWithWhereWithoutRevisionInput } from './csp-schedule-audit-event-update-many-with-where-without-revision.input';
import { CspScheduleAuditEventScalarWhereInput } from './csp-schedule-audit-event-scalar-where.input';

@InputType()
export class CspScheduleAuditEventUncheckedUpdateManyWithoutRevisionNestedInput {

    @Field(() => [CspScheduleAuditEventCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateWithoutRevisionInput)
    create?: Array<CspScheduleAuditEventCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleAuditEventCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleAuditEventCreateOrConnectWithoutRevisionInput>;

    @Field(() => [CspScheduleAuditEventUpsertWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAuditEventUpsertWithWhereUniqueWithoutRevisionInput)
    upsert?: Array<CspScheduleAuditEventUpsertWithWhereUniqueWithoutRevisionInput>;

    @Field(() => CspScheduleAuditEventCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAuditEventCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleAuditEventCreateManyRevisionInputEnvelope;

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

    @Field(() => [CspScheduleAuditEventUpdateWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAuditEventUpdateWithWhereUniqueWithoutRevisionInput)
    update?: Array<CspScheduleAuditEventUpdateWithWhereUniqueWithoutRevisionInput>;

    @Field(() => [CspScheduleAuditEventUpdateManyWithWhereWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAuditEventUpdateManyWithWhereWithoutRevisionInput)
    updateMany?: Array<CspScheduleAuditEventUpdateManyWithWhereWithoutRevisionInput>;

    @Field(() => [CspScheduleAuditEventScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAuditEventScalarWhereInput)
    deleteMany?: Array<CspScheduleAuditEventScalarWhereInput>;
}
