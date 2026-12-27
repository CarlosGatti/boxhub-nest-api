import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventScalarWhereInput } from './csp-operations-audit-event-scalar-where.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventUpdateManyMutationInput } from './csp-operations-audit-event-update-many-mutation.input';

@InputType()
export class CspOperationsAuditEventUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspOperationsAuditEventScalarWhereInput, {nullable:false})
    @Type(() => CspOperationsAuditEventScalarWhereInput)
    where!: CspOperationsAuditEventScalarWhereInput;

    @Field(() => CspOperationsAuditEventUpdateManyMutationInput, {nullable:false})
    @Type(() => CspOperationsAuditEventUpdateManyMutationInput)
    data!: CspOperationsAuditEventUpdateManyMutationInput;
}
