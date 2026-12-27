import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestEventWhereInput } from './csp-deescalation-request-event-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventOrderByWithRelationInput } from './csp-deescalation-request-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestEventScalarFieldEnum } from './csp-deescalation-request-event-scalar-field.enum';

@ArgsType()
export class FindFirstCspDeescalationRequestEventOrThrowArgs {

    @Field(() => CspDeescalationRequestEventWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereInput)
    where?: CspDeescalationRequestEventWhereInput;

    @Field(() => [CspDeescalationRequestEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspDeescalationRequestEventOrderByWithRelationInput>;

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspDeescalationRequestEventScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspDeescalationRequestEventScalarFieldEnum>;
}
