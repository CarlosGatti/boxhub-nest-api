import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventWhereInput } from './csp-operations-audit-event-where.input';

@InputType()
export class CspOperationsAuditEventListRelationFilter {

    @Field(() => CspOperationsAuditEventWhereInput, {nullable:true})
    every?: CspOperationsAuditEventWhereInput;

    @Field(() => CspOperationsAuditEventWhereInput, {nullable:true})
    some?: CspOperationsAuditEventWhereInput;

    @Field(() => CspOperationsAuditEventWhereInput, {nullable:true})
    none?: CspOperationsAuditEventWhereInput;
}
