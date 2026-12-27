import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventUpdateWithoutActorInput } from './csp-deescalation-request-event-update-without-actor.input';
import { CspDeescalationRequestEventCreateWithoutActorInput } from './csp-deescalation-request-event-create-without-actor.input';

@InputType()
export class CspDeescalationRequestEventUpsertWithWhereUniqueWithoutActorInput {

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;

    @Field(() => CspDeescalationRequestEventUpdateWithoutActorInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventUpdateWithoutActorInput)
    update!: CspDeescalationRequestEventUpdateWithoutActorInput;

    @Field(() => CspDeescalationRequestEventCreateWithoutActorInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateWithoutActorInput)
    create!: CspDeescalationRequestEventCreateWithoutActorInput;
}
