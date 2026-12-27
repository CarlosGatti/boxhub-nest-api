import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';
import { CspInmateOrderByWithRelationInput } from './csp-inmate-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspInmateCountAggregateInput } from './csp-inmate-count-aggregate.input';
import { CspInmateMinAggregateInput } from './csp-inmate-min-aggregate.input';
import { CspInmateMaxAggregateInput } from './csp-inmate-max-aggregate.input';

@ArgsType()
export class CspInmateAggregateArgs {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;

    @Field(() => [CspInmateOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspInmateOrderByWithRelationInput>;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspInmateCountAggregateInput, {nullable:true})
    _count?: CspInmateCountAggregateInput;

    @Field(() => CspInmateMinAggregateInput, {nullable:true})
    _min?: CspInmateMinAggregateInput;

    @Field(() => CspInmateMaxAggregateInput, {nullable:true})
    _max?: CspInmateMaxAggregateInput;
}
