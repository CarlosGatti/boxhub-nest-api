import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateManyActorInput } from './csp-operations-audit-event-create-many-actor.input';
import { Type } from 'class-transformer';

@InputType()
export class CspOperationsAuditEventCreateManyActorInputEnvelope {

    @Field(() => [CspOperationsAuditEventCreateManyActorInput], {nullable:false})
    @Type(() => CspOperationsAuditEventCreateManyActorInput)
    data!: Array<CspOperationsAuditEventCreateManyActorInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
