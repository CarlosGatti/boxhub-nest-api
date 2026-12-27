import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspDeescalationRequestEventOrThrowArgs {

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;
}
