import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventCreateManyActorInput } from './csp-schedule-audit-event-create-many-actor.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAuditEventCreateManyActorInputEnvelope {

    @Field(() => [CspScheduleAuditEventCreateManyActorInput], {nullable:false})
    @Type(() => CspScheduleAuditEventCreateManyActorInput)
    data!: Array<CspScheduleAuditEventCreateManyActorInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
