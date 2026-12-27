import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsAuditEventUpdateInput } from './csp-operations-audit-event-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';

@ArgsType()
export class UpdateOneCspOperationsAuditEventArgs {

    @Field(() => CspOperationsAuditEventUpdateInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateInput)
    data!: CspOperationsAuditEventUpdateInput;

    @Field(() => CspOperationsAuditEventWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>;
}
