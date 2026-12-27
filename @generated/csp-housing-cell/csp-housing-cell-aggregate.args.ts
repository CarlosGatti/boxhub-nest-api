import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingCellWhereInput } from './csp-housing-cell-where.input';
import { Type } from 'class-transformer';
import { CspHousingCellOrderByWithRelationInput } from './csp-housing-cell-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspHousingCellCountAggregateInput } from './csp-housing-cell-count-aggregate.input';
import { CspHousingCellAvgAggregateInput } from './csp-housing-cell-avg-aggregate.input';
import { CspHousingCellSumAggregateInput } from './csp-housing-cell-sum-aggregate.input';
import { CspHousingCellMinAggregateInput } from './csp-housing-cell-min-aggregate.input';
import { CspHousingCellMaxAggregateInput } from './csp-housing-cell-max-aggregate.input';

@ArgsType()
export class CspHousingCellAggregateArgs {

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    @Type(() => CspHousingCellWhereInput)
    where?: CspHousingCellWhereInput;

    @Field(() => [CspHousingCellOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspHousingCellOrderByWithRelationInput>;

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspHousingCellCountAggregateInput, {nullable:true})
    _count?: CspHousingCellCountAggregateInput;

    @Field(() => CspHousingCellAvgAggregateInput, {nullable:true})
    _avg?: CspHousingCellAvgAggregateInput;

    @Field(() => CspHousingCellSumAggregateInput, {nullable:true})
    _sum?: CspHousingCellSumAggregateInput;

    @Field(() => CspHousingCellMinAggregateInput, {nullable:true})
    _min?: CspHousingCellMinAggregateInput;

    @Field(() => CspHousingCellMaxAggregateInput, {nullable:true})
    _max?: CspHousingCellMaxAggregateInput;
}
