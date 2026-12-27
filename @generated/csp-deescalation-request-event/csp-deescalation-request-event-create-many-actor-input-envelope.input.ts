import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCreateManyActorInput } from './csp-deescalation-request-event-create-many-actor.input';
import { Type } from 'class-transformer';

@InputType()
export class CspDeescalationRequestEventCreateManyActorInputEnvelope {

    @Field(() => [CspDeescalationRequestEventCreateManyActorInput], {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateManyActorInput)
    data!: Array<CspDeescalationRequestEventCreateManyActorInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
