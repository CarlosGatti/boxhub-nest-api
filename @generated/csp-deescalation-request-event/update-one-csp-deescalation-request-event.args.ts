import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestEventUpdateInput } from './csp-deescalation-request-event-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';

@ArgsType()
export class UpdateOneCspDeescalationRequestEventArgs {

    @Field(() => CspDeescalationRequestEventUpdateInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventUpdateInput)
    data!: CspDeescalationRequestEventUpdateInput;

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;
}
