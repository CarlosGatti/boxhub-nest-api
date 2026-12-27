import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventUpdateWithoutRequestInput } from './csp-deescalation-request-event-update-without-request.input';
import { CspDeescalationRequestEventCreateWithoutRequestInput } from './csp-deescalation-request-event-create-without-request.input';

@InputType()
export class CspDeescalationRequestEventUpsertWithWhereUniqueWithoutRequestInput {

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;

    @Field(() => CspDeescalationRequestEventUpdateWithoutRequestInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventUpdateWithoutRequestInput)
    update!: CspDeescalationRequestEventUpdateWithoutRequestInput;

    @Field(() => CspDeescalationRequestEventCreateWithoutRequestInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateWithoutRequestInput)
    create!: CspDeescalationRequestEventCreateWithoutRequestInput;
}
