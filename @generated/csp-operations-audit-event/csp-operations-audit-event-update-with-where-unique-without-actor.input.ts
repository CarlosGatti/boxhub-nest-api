import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventUpdateWithoutActorInput } from './csp-operations-audit-event-update-without-actor.input';

@InputType()
export class CspOperationsAuditEventUpdateWithWhereUniqueWithoutActorInput {

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspOperationsAuditEventUpdateWithoutActorInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateWithoutActorInput)
    data!: CspOperationsAuditEventUpdateWithoutActorInput;
}
