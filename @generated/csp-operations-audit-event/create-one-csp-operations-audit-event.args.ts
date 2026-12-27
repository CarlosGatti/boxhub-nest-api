import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateInput } from './csp-operations-audit-event-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspOperationsAuditEventArgs {

    @Field(() => CspOperationsAuditEventCreateInput, {nullable:false})
    @Type(() => CspOperationsAuditEventCreateInput)
    data!: CspOperationsAuditEventCreateInput;
}
