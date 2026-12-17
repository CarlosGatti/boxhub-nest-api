import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventUpdateWithoutActorInput } from './csp-schedule-audit-event-update-without-actor.input';
import { CspScheduleAuditEventCreateWithoutActorInput } from './csp-schedule-audit-event-create-without-actor.input';

@InputType()
export class CspScheduleAuditEventUpsertWithWhereUniqueWithoutActorInput {

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAuditEventUpdateWithoutActorInput, {nullable:false})
    @Type(() => CspScheduleAuditEventUpdateWithoutActorInput)
    update!: CspScheduleAuditEventUpdateWithoutActorInput;

    @Field(() => CspScheduleAuditEventCreateWithoutActorInput, {nullable:false})
    @Type(() => CspScheduleAuditEventCreateWithoutActorInput)
    create!: CspScheduleAuditEventCreateWithoutActorInput;
}
