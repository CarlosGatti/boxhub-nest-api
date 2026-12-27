import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventCreateWithoutRequestInput } from './csp-deescalation-request-event-create-without-request.input';

@InputType()
export class CspDeescalationRequestEventCreateOrConnectWithoutRequestInput {

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;

    @Field(() => CspDeescalationRequestEventCreateWithoutRequestInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateWithoutRequestInput)
    create!: CspDeescalationRequestEventCreateWithoutRequestInput;
}
