import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventCreateWithoutActorInput } from './csp-operations-audit-event-create-without-actor.input';

@InputType()
export class CspOperationsAuditEventCreateOrConnectWithoutActorInput {

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspOperationsAuditEventCreateWithoutActorInput, {nullable:false})
    @Type(() => CspOperationsAuditEventCreateWithoutActorInput)
    create!: CspOperationsAuditEventCreateWithoutActorInput;
}
