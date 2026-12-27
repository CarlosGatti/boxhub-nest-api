import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';
import { Type } from 'class-transformer';
import { CspHousingPodOrderByWithRelationInput } from './csp-housing-pod-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingPodCountAggregateInput } from './csp-housing-pod-count-aggregate.input';
import { CspHousingPodAvgAggregateInput } from './csp-housing-pod-avg-aggregate.input';
import { CspHousingPodSumAggregateInput } from './csp-housing-pod-sum-aggregate.input';
import { CspHousingPodMinAggregateInput } from './csp-housing-pod-min-aggregate.input';
import { CspHousingPodMaxAggregateInput } from './csp-housing-pod-max-aggregate.input';

@ArgsType()
export class CspHousingPodAggregateArgs {

    @Field(() => CspHousingPodWhereInput, {nullable:true})
    @Type(() => CspHousingPodWhereInput)
    where?: CspHousingPodWhereInput;

    @Field(() => [CspHousingPodOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingPodOrderByWithRelationInput>;

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspHousingPodCountAggregateInput, {nullable:true})
    _count?: CspHousingPodCountAggregateInput;

    @Field(() => CspHousingPodAvgAggregateInput, {nullable:true})
    _avg?: CspHousingPodAvgAggregateInput;

    @Field(() => CspHousingPodSumAggregateInput, {nullable:true})
    _sum?: CspHousingPodSumAggregateInput;

    @Field(() => CspHousingPodMinAggregateInput, {nullable:true})
    _min?: CspHousingPodMinAggregateInput;

    @Field(() => CspHousingPodMaxAggregateInput, {nullable:true})
    _max?: CspHousingPodMaxAggregateInput;
}
