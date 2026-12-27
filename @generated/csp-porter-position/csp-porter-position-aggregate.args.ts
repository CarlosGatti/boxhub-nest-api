import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';
import { Type } from 'class-transformer';
import { CspPorterPositionOrderByWithRelationInput } from './csp-porter-position-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterPositionCountAggregateInput } from './csp-porter-position-count-aggregate.input';
import { CspPorterPositionAvgAggregateInput } from './csp-porter-position-avg-aggregate.input';
import { CspPorterPositionSumAggregateInput } from './csp-porter-position-sum-aggregate.input';
import { CspPorterPositionMinAggregateInput } from './csp-porter-position-min-aggregate.input';
import { CspPorterPositionMaxAggregateInput } from './csp-porter-position-max-aggregate.input';

@ArgsType()
export class CspPorterPositionAggregateArgs {

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    @Type(() => CspPorterPositionWhereInput)
    where?: CspPorterPositionWhereInput;

    @Field(() => [CspPorterPositionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspPorterPositionOrderByWithRelationInput>;

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspPorterPositionCountAggregateInput, {nullable:true})
    _count?: CspPorterPositionCountAggregateInput;

    @Field(() => CspPorterPositionAvgAggregateInput, {nullable:true})
    _avg?: CspPorterPositionAvgAggregateInput;

    @Field(() => CspPorterPositionSumAggregateInput, {nullable:true})
    _sum?: CspPorterPositionSumAggregateInput;

    @Field(() => CspPorterPositionMinAggregateInput, {nullable:true})
    _min?: CspPorterPositionMinAggregateInput;

    @Field(() => CspPorterPositionMaxAggregateInput, {nullable:true})
    _max?: CspPorterPositionMaxAggregateInput;
}
