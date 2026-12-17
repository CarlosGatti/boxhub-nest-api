import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateWithoutActorInput } from './csp-schedule-audit-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventCreateOrConnectWithoutActorInput } from './csp-schedule-audit-event-create-or-connect-without-actor.input';
import { CspScheduleAuditEventCreateManyActorInputEnvelope } from './csp-schedule-audit-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';

@InputType()
export class CspScheduleAuditEventUncheckedCreateNestedManyWithoutActorInput {

    @Field(() => [CspScheduleAuditEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateWithoutActorInput)
    create?: Array<CspScheduleAuditEventCreateWithoutActorInput>;

    @Field(() => [CspScheduleAuditEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspScheduleAuditEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspScheduleAuditEventCreateOrConnectWithoutActorInput>;

    @Field(() => CspScheduleAuditEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAuditEventCreateManyActorInputEnvelope)
    createMany?: CspScheduleAuditEventCreateManyActorInputEnvelope;

    @Field(() => [CspScheduleAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>>;
}
