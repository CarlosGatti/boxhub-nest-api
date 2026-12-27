import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCreateWithoutActorInput } from './csp-deescalation-request-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventCreateOrConnectWithoutActorInput } from './csp-deescalation-request-event-create-or-connect-without-actor.input';
import { CspDeescalationRequestEventCreateManyActorInputEnvelope } from './csp-deescalation-request-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';

@InputType()
export class CspDeescalationRequestEventUncheckedCreateNestedManyWithoutActorInput {

    @Field(() => [CspDeescalationRequestEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateWithoutActorInput)
    create?: Array<CspDeescalationRequestEventCreateWithoutActorInput>;

    @Field(() => [CspDeescalationRequestEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspDeescalationRequestEventCreateOrConnectWithoutActorInput>;

    @Field(() => CspDeescalationRequestEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateManyActorInputEnvelope)
    createMany?: CspDeescalationRequestEventCreateManyActorInputEnvelope;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;
}
