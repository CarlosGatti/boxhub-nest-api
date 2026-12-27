import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventCreateInput } from './csp-operations-audit-event-create.input';
import { CspOperationsAuditEventUpdateInput } from './csp-operations-audit-event-update.input';

@ArgsType()
export class UpsertOneCspOperationsAuditEventArgs {

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;

    @Field(() => CspOperationsAuditEventCreateInput, {nullable:false})
    @Type(() => CspOperationsAuditEventCreateInput)
    create!: CspOperationsAuditEventCreateInput;

    @Field(() => CspOperationsAuditEventUpdateInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateInput)
    update!: CspOperationsAuditEventUpdateInput;
}
