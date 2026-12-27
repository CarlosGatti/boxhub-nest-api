import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsAuditEventUpdateManyMutationInput } from './csp-operations-audit-event-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventWhereInput } from './csp-operations-audit-event-where.input';

@ArgsType()
export class UpdateManyCspOperationsAuditEventArgs {

    @Field(() => CspOperationsAuditEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateManyMutationInput)
    data!: CspOperationsAuditEventUpdateManyMutationInput;

    @Field(() => CspOperationsAuditEventWhereInput, {nullable:true})
    @Type(() => CspOperationsAuditEventWhereInput)
    where?: CspOperationsAuditEventWhereInput;
}
