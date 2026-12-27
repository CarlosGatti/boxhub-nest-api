import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateManyInput } from './csp-operations-audit-event-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspOperationsAuditEventArgs {

    @Field(() => [CspOperationsAuditEventCreateManyInput], {nullable:false})
    @Type(() => CspOperationsAuditEventCreateManyInput)
    data!: Array<CspOperationsAuditEventCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
