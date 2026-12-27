import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusWhereInput } from './csp-inmate-temporary-status-where.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusOrderByWithRelationInput } from './csp-inmate-temporary-status-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCountAggregateInput } from './csp-inmate-temporary-status-count-aggregate.input';
import { CspInmateTemporaryStatusMinAggregateInput } from './csp-inmate-temporary-status-min-aggregate.input';
import { CspInmateTemporaryStatusMaxAggregateInput } from './csp-inmate-temporary-status-max-aggregate.input';

@ArgsType()
export class CspInmateTemporaryStatusAggregateArgs {

    @Field(() => CspInmateTemporaryStatusWhereInput, {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereInput)
    where?: CspInmateTemporaryStatusWhereInput;

    @Field(() => [CspInmateTemporaryStatusOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspInmateTemporaryStatusOrderByWithRelationInput>;

    @Field(() => CspInmateTemporaryStatusWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspInmateTemporaryStatusCountAggregateInput, {nullable:true})
    _count?: CspInmateTemporaryStatusCountAggregateInput;

    @Field(() => CspInmateTemporaryStatusMinAggregateInput, {nullable:true})
    _min?: CspInmateTemporaryStatusMinAggregateInput;

    @Field(() => CspInmateTemporaryStatusMaxAggregateInput, {nullable:true})
    _max?: CspInmateTemporaryStatusMaxAggregateInput;
}
