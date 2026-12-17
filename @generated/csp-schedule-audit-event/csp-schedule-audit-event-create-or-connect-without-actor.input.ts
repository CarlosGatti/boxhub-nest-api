import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAuditEventWhereUniqueInput } from './csp-schedule-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAuditEventCreateWithoutActorInput } from './csp-schedule-audit-event-create-without-actor.input';

@InputType()
export class CspScheduleAuditEventCreateOrConnectWithoutActorInput {

    @Field(() => CspScheduleAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAuditEventCreateWithoutActorInput, {nullable:false})
    @Type(() => CspScheduleAuditEventCreateWithoutActorInput)
    create!: CspScheduleAuditEventCreateWithoutActorInput;
}
