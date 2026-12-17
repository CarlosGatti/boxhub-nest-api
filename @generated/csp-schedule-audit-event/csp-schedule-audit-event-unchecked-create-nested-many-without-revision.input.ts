import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateWithoutRevisionInput } from './csp-schedule-audit-event-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventCreateOrConnectWithoutRevisionInput } from './csp-schedule-audit-event-create-or-connect-without-revision.input';
import { CspScheduleAuditEventCreateManyRevisionInputEnvelope } from './csp-schedule-audit-event-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';

@InputType()
export class CspScheduleAuditEventUncheckedCreateNestedManyWithoutRevisionInput {

    @Field(() => [CspScheduleAuditEventCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateWithoutRevisionInput)
    create?: Array<CspScheduleAuditEventCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleAuditEventCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleAuditEventCreateOrConnectWithoutRevisionInput>;

    @Field(() => CspScheduleAuditEventCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAuditEventCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleAuditEventCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>>;
}
