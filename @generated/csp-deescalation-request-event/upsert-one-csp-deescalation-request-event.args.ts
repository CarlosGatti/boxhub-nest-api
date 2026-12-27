import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventCreateInput } from './csp-deescalation-request-event-create.input';
import { CspDeescalationRequestEventUpdateInput } from './csp-deescalation-request-event-update.input';

@ArgsType()
export class UpsertOneCspDeescalationRequestEventArgs {

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;

    @Field(() => CspDeescalationRequestEventCreateInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateInput)
    create!: CspDeescalationRequestEventCreateInput;

    @Field(() => CspDeescalationRequestEventUpdateInput, {nullable:false})
    @Type(() => CspDeescalationRequestEventUpdateInput)
    update!: CspDeescalationRequestEventUpdateInput;
}
