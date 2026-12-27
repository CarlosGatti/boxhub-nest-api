import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventUpdateWithoutActorInput } from './csp-operations-audit-event-update-without-actor.input';
import { CspOperationsAuditEventCreateWithoutActorInput } from './csp-operations-audit-event-create-without-actor.input';

@InputType()
export class CspOperationsAuditEventUpsertWithWhereUniqueWithoutActorInput {

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspOperationsAuditEventUpdateWithoutActorInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateWithoutActorInput)
    update!: CspOperationsAuditEventUpdateWithoutActorInput;

    @Field(() => CspOperationsAuditEventCreateWithoutActorInput, {nullable:false})
    @Type(() => CspOperationsAuditEventCreateWithoutActorInput)
    create!: CspOperationsAuditEventCreateWithoutActorInput;
}
