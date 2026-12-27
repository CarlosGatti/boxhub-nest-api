import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventUpdateWithoutActorInput } from './csp-deescalation-request-event-update-without-actor.input';

@InputType()
export class CspDeescalationRequestEventUpdateWithWhereUniqueWithoutActorInput {

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;

    @Field(() => CspDeescalationRequestEventUpdateWithoutActorInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventUpdateWithoutActorInput)
    data!: CspDeescalationRequestEventUpdateWithoutActorInput;
}
