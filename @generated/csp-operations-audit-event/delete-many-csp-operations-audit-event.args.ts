import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsAuditEventWhereInput } from './csp-operations-audit-event-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspOperationsAuditEventArgs {

    @Field(() => CspOperationsAuditEventWhereInput, {nullable:true})
    @Type(() => CspOperationsAuditEventWhereInput)
    where?: CspOperationsAuditEventWhereInput;
}
