import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionWhereInput } from './csp-display-session-where.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionOrderByWithRelationInput } from './csp-display-session-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDisplaySessionCountAggregateInput } from './csp-display-session-count-aggregate.input';
import { CspDisplaySessionMinAggregateInput } from './csp-display-session-min-aggregate.input';
import { CspDisplaySessionMaxAggregateInput } from './csp-display-session-max-aggregate.input';

@ArgsType()
export class CspDisplaySessionAggregateArgs {

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    @Type(() => CspDisplaySessionWhereInput)
    where?: CspDisplaySessionWhereInput;

    @Field(() => [CspDisplaySessionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspDisplaySessionOrderByWithRelationInput>;

    @Field(() => CspDisplaySessionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspDisplaySessionCountAggregateInput, {nullable:true})
    _count?: CspDisplaySessionCountAggregateInput;

    @Field(() => CspDisplaySessionMinAggregateInput, {nullable:true})
    _min?: CspDisplaySessionMinAggregateInput;

    @Field(() => CspDisplaySessionMaxAggregateInput, {nullable:true})
    _max?: CspDisplaySessionMaxAggregateInput;
}
