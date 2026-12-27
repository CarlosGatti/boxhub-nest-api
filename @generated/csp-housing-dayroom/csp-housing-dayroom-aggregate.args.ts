import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomOrderByWithRelationInput } from './csp-housing-dayroom-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingDayroomWhereUniqueInput } from './csp-housing-dayroom-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingDayroomCountAggregateInput } from './csp-housing-dayroom-count-aggregate.input';
import { CspHousingDayroomAvgAggregateInput } from './csp-housing-dayroom-avg-aggregate.input';
import { CspHousingDayroomSumAggregateInput } from './csp-housing-dayroom-sum-aggregate.input';
import { CspHousingDayroomMinAggregateInput } from './csp-housing-dayroom-min-aggregate.input';
import { CspHousingDayroomMaxAggregateInput } from './csp-housing-dayroom-max-aggregate.input';

@ArgsType()
export class CspHousingDayroomAggregateArgs {

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereInput)
    where?: CspHousingDayroomWhereInput;

    @Field(() => [CspHousingDayroomOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingDayroomOrderByWithRelationInput>;

    @Field(() => CspHousingDayroomWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingDayroomWhereUniqueInput, 'id' | 'podId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspHousingDayroomCountAggregateInput, {nullable:true})
    _count?: CspHousingDayroomCountAggregateInput;

    @Field(() => CspHousingDayroomAvgAggregateInput, {nullable:true})
    _avg?: CspHousingDayroomAvgAggregateInput;

    @Field(() => CspHousingDayroomSumAggregateInput, {nullable:true})
    _sum?: CspHousingDayroomSumAggregateInput;

    @Field(() => CspHousingDayroomMinAggregateInput, {nullable:true})
    _min?: CspHousingDayroomMinAggregateInput;

    @Field(() => CspHousingDayroomMaxAggregateInput, {nullable:true})
    _max?: CspHousingDayroomMaxAggregateInput;
}
